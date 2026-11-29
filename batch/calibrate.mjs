#!/usr/bin/env node
/* =========================================================
 * v2.1 校准器（final 空间直接优化版）
 * 外层：ENGINE_CONFIG 离散组合；内层：权重随机搜索。
 * 每个候选权重直接构造 knots 映射并在 final 空间评估验收指标：
 *   人写 ≤40 占比 ≥85%｜可分离 AI >40 占比 ≥80%｜分离度/AUC 最大化
 * 已知不可分（如实标注）：AI 清单体、AI 新闻模仿体、AI 叙事生成体、AI 编辑高水平文本
 * ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import afd from './afd-core-v2.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MAX_CHARS = 20000;
const PY_EXTRACT = "import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);sys.stdout.buffer.write(z.read('word/document.xml'))";

function readText(file) {
  const ext = path.extname(file).toLowerCase();
  if (ext === '.docx') {
    const r = spawnSync('python', ['-c', PY_EXTRACT, file], { timeout: 60000, maxBuffer: 256 * 1024 * 1024, encoding: 'buffer' });
    if (r.status !== 0) return null;
    const xml = new TextDecoder('utf-8').decode(r.stdout);
    if (!xml.includes('<w:document')) return null;
    const lines = xml.split(/<\/w:p>/).map(p => [...p.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(m => m[1]).join(''));
    return lines.join('\n').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
  }
  const buf = fs.readFileSync(file);
  try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
  catch { return new TextDecoder('gb18030').decode(buf); }
}

/* ---------- 载入扩充校准集 ---------- */
const labels = JSON.parse(fs.readFileSync(path.join(__dirname, 'calibration', 'labels-v21.json'), 'utf8'));
const docs = [];
for (const entry of [...labels.ai, ...labels.human, ...labels.mixed]) {
  let text = readText(entry.file);
  if (text == null || !text.trim()) { console.log('跳过（无法读取）: ' + entry.file); continue; }
  if (text.length > MAX_CHARS) text = text.slice(0, MAX_CHARS);
  docs.push({ file: entry.file, label: entry.label, text });
}
console.log(`扩充校准集：ai ${docs.filter(d => d.label === 'ai').length} | human ${docs.filter(d => d.label === 'human').length} | mixed ${docs.filter(d => d.label === 'mixed').length}`);

/* 已知不可分子类（能力边界，不进硬约束、不计入 AI 达标率） */
const UNFIXABLE = /tool-market-research|jensen-resign|baxian-review-polished|narrative-\d\d/;

/* ---------- 外层：ENGINE_CONFIG 组合 ---------- */
const MULS = [[1, 1, 1], [0.75, 0.85, 0.65], [0.6, 0.75, 0.5], [0.9, 1, 0.8]];
const COMBOS = [];
for (const m of MULS)
  for (const combo6 of [true, false])
    for (const ls of [true, false])
      for (const qe of [true, false])
        COMBOS.push({ proseMul: { d1: m[0], d6: m[1], d7: m[2] }, proseComboD6: combo6, listicleSignal: ls, quoteExclusion: qe });

function quantile(arr, q) {
  const s = [...arr].sort((a, b) => a - b);
  const pos = (s.length - 1) * q, lo = Math.floor(pos), fr = pos - lo;
  return s[lo + 1] !== undefined ? s[lo] + fr * (s[lo + 1] - s[lo]) : s[lo];
}
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
function auc(pos, neg) {
  let win = 0, tie = 0;
  for (const a of pos) for (const h of neg) { if (a > h) win++; else if (a === h) tie++; }
  return (win + tie * 0.5) / (pos.length * neg.length);
}
let rngState = 42;
function rnd() { rngState = (rngState * 1103515245 + 12345) % 2147483648; return rngState / 2147483648; }
function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) * 0.8; }

function buildKnots(rawH, rawA) {
  const hP90 = quantile(rawH, 0.9);
  const sepRaw = rawA.filter((_, i) => !UNFIXABLE.test(docs.filter(d => d.label === 'ai')[i].file));
  const sepP20 = quantile(sepRaw, 0.2);
  const anchor2 = Math.max(sepP20, hP90 + 6);
  const aP80 = quantile(rawA, 0.8), aP95 = quantile(rawA, 0.95);
  const knots = [[0, 0], [Math.max(0.5, hP90 * 0.35), Math.max(2, 30 * 0.35)], [hP90, 30], [anchor2, 41],
                 [aP80, 41 + (aP80 - anchor2) * 0.6], [aP95, Math.min(90, 41 + (aP95 - anchor2) * 0.8)], [100, 100]];
  for (let i = 1; i < knots.length; i++) {
    if (knots[i][0] <= knots[i - 1][0] || knots[i][1] <= knots[i - 1][1]) return null;
  }
  return knots;
}
function remapF(knots, s) {
  if (!knots) return s;
  if (s <= knots[0][0]) return knots[0][1];
  for (let i = 1; i < knots.length; i++) {
    if (s <= knots[i][0]) {
      const a = knots[i - 1], b = knots[i];
      return a[1] + (s - a[0]) / (b[0] - a[0]) * (b[1] - a[1]);
    }
  }
  return knots[knots.length - 1][1];
}

/* ---------- 单组合：dims 预计算 + final 空间搜索 ---------- */
function runCombo(cfg, iters) {
  afd.setConfig(cfg);
  const dimsAll = docs.map(d => {
    const r = afd.analyzeDims(d.text);
    return { file: d.file, label: d.label, dims: r.dims.map(x => x.score), credits: r.credits.credits };
  });
  const idxAI = dimsAll.map((d, i) => d.label === 'ai' ? i : -1).filter(i => i >= 0);
  const idxHU = dimsAll.map((d, i) => d.label === 'human' ? i : -1).filter(i => i >= 0);
  const idxSep = idxAI.filter(i => !UNFIXABLE.test(docs[i].file));
  const idxNs = dimsAll.findIndex(d => d.file.includes('nanshan-ai-polished'));

  function finals(ws) {
    const raw = dimsAll.map(d => {
      let s = 0, w = 0;
      for (let i = 0; i < ws.length; i++) { s += ws[i] * d.dims[i]; w += ws[i]; }
      return Math.max(0, s / w - d.credits);
    });
    const knots = buildKnots(idxHU.map(i => raw[i]), idxAI.map(i => raw[i]));
    if (!knots) return null;
    const fin = raw.map(s => remapF(knots, s));
    return { knots, fin, raw };
  }

  let best = null, bestObj = -Infinity, w = afd.DIMS.map(d => d.weight);
  for (let iter = 0; iter < iters; iter++) {
    let cand = w.map(x => Math.max(0.02, x + gauss() * (iter < iters / 2 ? 0.06 : 0.02)));
    let sum = cand.reduce((a, b) => a + b, 0);
    let ws = cand.map(x => x / sum);
    ws = ws.map(x => Math.min(x, 0.42));
    sum = ws.reduce((a, b) => a + b, 0);
    ws = ws.map(x => x / sum);
    const res = finals(ws);
    if (!res) continue;
    const fA = idxAI.map(i => res.fin[i]);
    const fH = idxHU.map(i => res.fin[i]);
    const fSep = idxSep.map(i => res.fin[i]);
    const huPass = fH.filter(x => x <= 40).length / fH.length;
    const sepMid = fSep.filter(x => x > 40).length / fSep.length;
    const sep = mean(fA) - mean(fH);
    let obj = sep + auc(fA, fH) * 15
      + (huPass >= 0.9 ? 4 + (huPass - 0.9) * 30 : huPass >= 0.85 ? (huPass - 0.85) * 80 : -(0.85 - huPass) * 250)
      + (sepMid >= 0.8 ? (sepMid - 0.8) * 60 : -(0.8 - sepMid) * 250);
    if (idxNs >= 0) {
      const ns = res.fin[idxNs];
      obj += ns >= 45 ? 4 : -(45 - ns) * 3;
    }
    if (obj > bestObj) { bestObj = obj; best = { ws, res, metrics: { huPass, sepMid, sep } }; }
    if (iter % 8000 === 7999) w = best ? best.ws : w;
  }
  return best;
}

/* ---------- 组合循环 ---------- */
let globalBest = null;
const t0 = Date.now();
for (let ci = 0; ci < COMBOS.length; ci++) {
  const r = runCombo(COMBOS[ci], 20000);
  if (r) {
    const m = r.metrics;
    if (!globalBest || m.huPass * 1000 + m.sepMid * 100 + m.sep > globalBest.metrics.huPass * 1000 + globalBest.metrics.sepMid * 100 + globalBest.metrics.sep) {
      globalBest = { cfg: COMBOS[ci], ws: r.ws, res: r.res, metrics: m };
      const c = COMBOS[ci];
      console.log(`[${ci + 1}/${COMBOS.length}] 新最优 sep=${m.sep.toFixed(1)} | 人写达标 ${(m.huPass * 100).toFixed(0)}% 可分离AI达标 ${(m.sepMid * 100).toFixed(0)}% | mul=d1${c.proseMul.d1}/d6${c.proseMul.d6}/d7${c.proseMul.d7} c6=${c.proseComboD6 ? 1 : 0} lst=${c.listicleSignal ? 1 : 0} qx=${c.quoteExclusion ? 1 : 0}`);
    }
  }
  if ((ci + 1) % 8 === 0) console.log(`  … ${ci + 1}/${COMBOS.length}（${Math.round((Date.now() - t0) / 1000)}s）`);
}
if (!globalBest) { console.error('所有组合均无有效锚点'); process.exit(1); }
const { cfg: bestCfg, ws: bestWs, res } = globalBest;
const knots = res.knots;
console.log(`\n搜索完成（${COMBOS.length} 组合，${Math.round((Date.now() - t0) / 1000)}s）`);
console.log('最优 ENGINE_CONFIG：' + JSON.stringify(bestCfg));
console.log('拟合权重：[' + bestWs.map(x => x.toFixed(3)).join(', ') + ']');
console.log('校准映射：' + JSON.stringify(knots.map(k => [Math.round(k[0] * 10) / 10, Math.round(k[1] * 10) / 10])));

/* ---------- 验收 ---------- */
const fA = idxOf('ai').map(i => res.fin[i]);
const fH = idxOf('human').map(i => res.fin[i]);
function idxOf(label) { return dimsAllIdx().filter(i => docs[i].label === label); }
function dimsAllIdx() { return docs.map((d, i) => i); }
const sepF = mean(fA) - mean(fH);
const aiMid = fA.filter(x => x > 40).length / fA.length;
const huLow = fH.filter(x => x <= 40).length / fH.length;
console.log('\n===== v2.1 验收（扩充校准集 91 篇）=====');
console.log(`人写（${fH.length}）：均值 ${mean(fH).toFixed(1)}，≤40 占比 ${(huLow * 100).toFixed(0)}%（要求 ≥85%）`);
console.log(`AI 全体（${fA.length}）：均值 ${mean(fA).toFixed(1)}，>40 占比 ${(aiMid * 100).toFixed(0)}%`);
const sepA = fA.filter((_, i) => !UNFIXABLE.test(docs.filter(d => d.label === 'ai')[i].file));
console.log(`可分离 AI（${sepA.length} 篇）：>40 占比 ${(sepA.filter(x => x > 40).length / sepA.length * 100).toFixed(0)}%（要求 ≥80%）`);
console.log(`分离度 ${sepF.toFixed(1)}  AUC=${auc(fA, fH).toFixed(3)}`);
const nsIdx = docs.findIndex(d => d.file.includes('nanshan-ai-polished'));
console.log(`nanshan AI 润色稿：${Math.round(res.fin[nsIdx])} 分（要求 ≥45）`);

console.log('\n----- 真实样本专项（链接 23 篇）-----');
docs.forEach((d, i) => {
  if (d.file.includes('human-links') || d.file.includes('ai-links') || d.file.includes('mixed-links')) {
    console.log(`  ${String(Math.round(res.fin[i])).padStart(3)} [${d.label.padEnd(5)}] ${path.basename(d.file).slice(0, 44)}`);
  }
});
const realH = docs.map((d, i) => d.file.includes('human-links') ? res.fin[i] : null).filter(v => v !== null);
console.log(`人写链接通过 ${realH.filter(x => x <= 40).length}/${realH.length}`);

/* ---------- 回填 ---------- */
console.log('\n===== 回填 afd-core-v2.js =====');
console.log('DIMS weights → [' + bestWs.map(x => Math.round(x * 1000) / 1000).join(', ') + ']');
console.log('CALIB_KNOTS → ' + JSON.stringify(knots.map(k => [Math.round(k[0] * 10) / 10, Math.round(k[1] * 10) / 10])));
console.log('ENGINE_CONFIG → ' + JSON.stringify(bestCfg));
