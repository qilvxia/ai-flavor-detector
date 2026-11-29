#!/usr/bin/env node
/* 特征诊断：对 20 个候选统计特征逐一测 ai/human 均值与 AUC，指导 D7/D8 重建 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const labels = JSON.parse(fs.readFileSync(path.join(__dirname, 'calibration', 'labels.json'), 'utf8'));
const PY = "import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);sys.stdout.buffer.write(z.read('word/document.xml'))";
function readText(file) {
  if (/\.docx$/i.test(file)) {
    const r = spawnSync('python', ['-c', PY, file], { timeout: 60000, maxBuffer: 256e6, encoding: 'buffer' });
    if (r.status !== 0) return null;
    const xml = new TextDecoder('utf-8').decode(r.stdout);
    const lines = xml.split(/<\/w:p>/).map(p => [...p.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(m => m[1]).join(''));
    return lines.join('\n').trim();
  }
  try { return new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(file)); }
  catch { return new TextDecoder('gb18030').decode(fs.readFileSync(file)); }
}
function auc(pos, neg) { let w = 0, t = 0; for (const a of pos) for (const h of neg) { if (a > h) w++; else if (a === h) t++; } return (w + t * 0.5) / (pos.length * neg.length); }

const docs = [];
for (const e of [...labels.ai, ...labels.human]) {
  let t = readText(e.file); if (!t) continue;
  if (t.length > 20000) t = t.slice(0, 20000);
  docs.push({ label: e.label, text: t });
}
console.log('载入 ' + docs.length + ' 篇（ai ' + docs.filter(d => d.label === 'ai').length + ' / human ' + docs.filter(d => d.label === 'human').length + '）\n');

function feat(name, fn) {
  const vals = docs.map(d => {
    try { return fn(d.text) || 0; } catch { return 0; }
  });
  const ai = vals.filter((_, i) => docs[i].label === 'ai');
  const hu = vals.filter((_, i) => docs[i].label === 'human');
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const A = auc(ai, hu);
  console.log(`${(A >= 0.6 || A <= 0.4) ? '✓' : ' '} ${name.padEnd(24)} ai=${mean(ai).toFixed(2).padStart(7)} human=${mean(hu).toFixed(2).padStart(7)}  AUC=${A.toFixed(3)}${A < 0.5 ? '（反向' + (1 - A).toFixed(3) + '）' : ''}`);
  return A;
}
const proseOf = t => t.split('\n').filter(l => l.trim() && !/^\s*[|#>`]/.test(l) && !/^\s*([-*+•]|\d+[.、)])/.test(l)).join('\n');
const sentsOf = t => proseOf(t).split(/(?=[。！？；])|。|！|？|；/).map(s => s.trim()).filter(s => s.length > 3);

feat('句长CV（散文）', t => {
  const s = sentsOf(t); if (s.length < 4) return null;
  const l = s.map(x => x.length); const m = l.reduce((a, b) => a + b, 0) / l.length;
  return Math.sqrt(l.reduce((a, b) => a + (b - m) ** 2, 0) / l.length) / m;
});
feat('平均句长（字）', t => { const s = sentsOf(t); return s.length ? s.reduce((a, b) => a + b.length, 0) / s.length : null; });
feat('长句占比 ≥40字', t => { const s = sentsOf(t); return s.length ? s.filter(x => x.length >= 40).length / s.length : null; });
feat('短句占比 ≤12字', t => { const s = sentsOf(t); return s.length ? s.filter(x => x.length <= 12).length / s.length : null; });
feat('段首连接词占比', t => {
  const ps = t.split(/\n+/).filter(x => x.trim().length > 20);
  if (!ps.length) return null;
  return ps.filter(p => /^(同时|此外|因此|然而|但|而|且|并|所以|于是|接着|首先|其次|最后|另外|与此同时|值得注意的是|总的来说|事实上|实际上|具体)/.test(p.trim())).length / ps.length;
});
feat('HEDGE模糊限定/千字', t => {
  const p = proseOf(t);
  return (p.match(/(一定程度上|相对|较为|相对而言|通常|一般来说|一般而言|某种程度|或许|可能|往往|往往|基本上|大体|大致)/g) || []).length / p.length * 1000;
});
feat('空转指标词/千字', t => {
  const p = proseOf(t);
  return (p.match(/(各类|各种|相关|相应|适当|合理|明显|充分|基本|有效|良好|优良|突出|显著水平|稳步|扎实)/g) || []).length / p.length * 1000;
});
feat('冒号引导句/千字', t => (proseOf(t).match(/[^。：]{2,16}：/g) || []).length / proseOf(t).length * 1000);
feat('问句占比', t => { const s = sentsOf(t); return s.length ? s.filter(x => /[？?]/.test(x)).length / s.length : null; });
feat('引号强调/千字', t => (t.match(/[“"][^”"]{2,12}[”"]/g) || []).length / t.length * 1000);
feat('破折号/千字', t => (t.match(/——/g) || []).length / t.length * 1000);
feat('顿号/千字', t => (proseOf(t).match(/、/g) || []).length / proseOf(t).length * 1000);
feat('分号/千字', t => (proseOf(t).match(/；/g) || []).length / proseOf(t).length * 1000);
feat('二分模具/千字', t => (proseOf(t).match(/(不是|并非|不只是|不仅)[^，。]{1,14}，?(而是|更是|而且|更是)|不在于[^，。]{1,12}，?而在于|与其说[^，。]{1,12}，?不如说/g) || []).length / proseOf(t).length * 1000);
feat('通过X实现Y/千字', t => (proseOf(t).match(/通过[^，。]{2,16}，?(实现|提供|达成|确保|提升|完成|保障)/g) || []).length / proseOf(t).length * 1000);
feat('的频率', t => { const p = proseOf(t); const c = p.match(/[\u4e00-\u9fff]/g); return c ? (p.match(/的/g) || []).length / c.length : null; });
feat('MATTR50', t => {
  const clean = proseOf(t).replace(/[^\u4e00-\u9fff]/g, '');
  if (clean.length < 80) return null;
  let sum = 0, n = 0; const step = Math.max(20, Math.floor(clean.length / 30));
  for (let i = 0; i + 50 <= clean.length; i += step) { const seg = clean.substr(i, 50); sum += new Set(seg).size / 50; n++; }
  return n ? sum / n : null;
});
feat('相邻句bigram重叠', t => {
  const s = sentsOf(t); let sum = 0, n = 0;
  for (let i = 1; i < s.length; i++) {
    if (s[i-1].length < 8 || s[i].length < 8) continue;
    const A = new Set(), B = new Set();
    for (let j = 0; j < s[i-1].length - 1; j++) A.add(s[i-1].substr(j, 2));
    for (let j = 0; j < s[i].length - 1; j++) B.add(s[i].substr(j, 2));
    let inter = 0, cnt = 0; for (const x of A) { cnt++; if (B.has(x)) inter++; }
    if (cnt) { sum += inter / cnt; n++; }
  }
  return n ? sum / n : null;
});
feat('句数字差（max/min句长比）', t => { const s = sentsOf(t).map(x => x.length); if (s.length < 4) return null; return Math.max(...s) / Math.max(1, Math.min(...s)); });
feat('英文AI词/千字', t => (t.match(/\b(seamless(?:ly)?|robust|leverage|comprehensive|crucial|pivotal|foster|delve|tapestry|It is recommended|ensure[sd]?|Furthermore|Moreover|Additionally)\b/gi) || []).length / t.length * 1000);
