#!/usr/bin/env node
/* =========================================================
 * AI 味检测器 v2 · 批量打分脚本
 * 复用 batch/afd-core.js（回植自 index.html 的 v2 评分核心）
 *
 * 用法：
 *   node batch/score-batch.mjs --check                 校准自检（SAMPLES 基准）
 *   node batch/score-batch.mjs --dump "D:\x\a.docx"    查看单个文件的提取文本与打分
 *   node batch/score-batch.mjs --roots "D:\项目资料" --limit 10   小样本试跑
 *   node batch/score-batch.mjs                          全量（默认 E:\ 与 D:\项目资料）
 * 输出：
 *   batch/report/ai-flavor-details.csv   全量明细（含 v1 对比列）
 *   batch/report/ai-flavor-report.md     汇总报告清单
 * ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import afd from './afd-core.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPORT_DIR = path.join(__dirname, 'report');
const MAX_CHARS = 20000;                       // 与网页版 textarea 上限一致
const DEFAULT_ROOTS = ['E:\\', 'D:\\项目资料'];

/* ---------------- 参数 ---------------- */
const argv = process.argv.slice(2);
const argOf = (flag) => { const i = argv.indexOf(flag); return i >= 0 ? argv[i + 1] : null; };
const MODE_CHECK = argv.includes('--check');
const DUMP = argOf('--dump');
const ROOTS = argOf('--roots') ? argOf('--roots').split('|') : DEFAULT_ROOTS;
const LIMIT = Number(argOf('--limit') || 0);

/* ---------------- 文件发现 ---------------- */
const SKIP_DIRS = new Set(['$recycle.bin', 'system volume information', '.git', 'node_modules']);
const EXTS = new Set(['.docx', '.md', '.markdown', '.txt']);

function walk(dir, out) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.isSymbolicLink()) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name.toLowerCase())) continue;
      if (path.resolve(p).toLowerCase().startsWith(path.resolve(REPORT_DIR).toLowerCase())) continue;
      if (/batch[\\/]calibration$/i.test(path.resolve(p))) continue; /* 校准样本不参与语料评测 */
      walk(p, out);
    } else if (e.isFile()) {
      if (EXTS.has(path.extname(e.name).toLowerCase())) out.push(p);
    }
  }
}

/* ---------------- 文本解码 ---------------- */
let decUtf8 = null, decGbk = null;
try { decUtf8 = new TextDecoder('utf-8', { fatal: true }); } catch { /* 不可能 */ }
try { decGbk = new TextDecoder('gb18030'); } catch { decGbk = null; }

function decodeText(buf) {
  try { return { text: decUtf8.decode(buf), enc: 'UTF-8' }; } catch { /* 非 UTF-8 */ }
  if (decGbk) {
    const t = decGbk.decode(buf);
    const bad = (t.match(/\uFFFD/g) || []).length;
    if (bad / Math.max(1, t.length) < 0.05) return { text: t, enc: 'GB18030' };
  }
  return { text: null, enc: null };
}

/* ---------------- docx 正文提取 ---------------- */
let pyCmd = null;
function probePython() {
  const script = 'import zipfile,sys;print("ok")';
  for (const cmd of ['python', 'py']) {
    try {
      const r = spawnSync(cmd, ['-c', script], { encoding: 'utf8', timeout: 20000 });
      if (r.status === 0 && (r.stdout || '').includes('ok')) return cmd;
    } catch { /* 忽略 */ }
  }
  return null;
}

const PY_EXTRACT = "import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);sys.stdout.buffer.write(z.read('word/document.xml'))";

function xmlToText(xml) {
  if (!xml || !xml.includes('<w:document')) throw new Error('不是有效的 word/document.xml');
  const paras = xml.split(/<\/w:p>/);
  const lines = [];
  for (const p of paras) {
    const s = p
      .replace(/<w:tab[^>]*\/>/g, '<w:t>\t</w:t>')
      .replace(/<w:br[^>]*\/>/g, '<w:t>\n</w:t>');
    const runs = [...s.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(m => m[1]).join('');
    lines.push(xmlDecode(runs));
  }
  return lines.join('\n')
    .replace(/\r/g, '')
    .replace(/[ \t]+(?=\n)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function xmlDecode(s) {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

function extractDocx(file) {
  if (pyCmd) {
    const r = spawnSync(pyCmd, ['-c', PY_EXTRACT, file],
      { timeout: 120000, maxBuffer: 512 * 1024 * 1024, encoding: 'buffer' });
    if (r.status !== 0) throw new Error('docx 解压失败(python): ' + (r.stderr || '').toString().trim().slice(0, 120));
    return xmlToText(new TextDecoder('utf-8').decode(r.stdout));
  }
  const ps1 = path.join(__dirname, 'docx-extract.ps1');
  const r = spawnSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ps1, file],
    { timeout: 180000, maxBuffer: 512 * 1024 * 1024, encoding: 'buffer' });
  if (r.status !== 0) throw new Error('docx 解压失败(powershell): ' + (r.stderr || '').toString().trim().slice(0, 120));
  return xmlToText(new TextDecoder('utf-8').decode(r.stdout));
}

/* ---------------- 归类：人工文档 / 程序生成类 / 数据词表类 ---------------- */
const PROG_PATH = [
  [/baidunetdiskdownload/i, '软件安装盘目录'],
  [/[\\/]game[\\/]/i, '游戏数据目录'],
  [/[\\/](?:[.]?venv|site-packages|dist-info)[\\/]/i, 'Python 依赖元数据'],
  [/[\\/](?:obj|bin)[\\/](?:debug|release)/i, '编译构建产物'],
  [/__next/i, 'Next.js 构建产物'],
  [/protel99|scl_sdk|rsnetworx|ftview|studio5000/i, '软件/SDK 自带文件'],
  [/[\\/]device description[\\/]/i, '设备描述文件（程序生成）'],
  [/inplant[ _]scada/i, '软件安装目录'],
];
const PROG_NAME = [
  [/^(manifest|toc_map|delplist|ualogfile|dummy|deleted|langexch|syscfg|log|trace|print10|selection|ccmigrator|migratorlog|projecteditor|displaysimport|config01|his01|this_odbc|readme|read_first|read-first|license|licence|notice|copying|authors|changelog|changes|news|todo|install|top_level|entry_points|pkg-info|requirements|parameters|version|contents)/i, '程序自带说明/日志'],
  [/\.(?:dbf|xdb|gdb|bak|tmp)\./i, '数据/临时文件'],
];

/* 内容启发：短行清单/词表类。先剥表格/代码行再判定（修复 v1 把表格式散文误判的问题） */
function looksLikeData(text) {
  const stripped = text.split('\n')
    .filter(l => l.trim() && !/^\s*\|/.test(l) && !/^\s*(```|~~~)/.test(l) && (l.match(/\|/g) || []).length < 2)
    .map(l => l.replace(/\s/g, '').length);
  if (stripped.length < 30) return false;
  const sorted = [...stripped].sort((a, b) => a - b);
  const med = sorted[Math.floor(sorted.length / 2)];
  const avg = stripped.reduce((a, b) => a + b, 0) / stripped.length;
  return med <= 35 && avg <= 40;
}

function classify(file, ext, text) {
  const name = path.basename(file);
  if (/^~\$/.test(name)) return { cat: '程序生成类', note: 'Word 临时锁文件' };
  for (const [re, why] of PROG_PATH) if (re.test(file)) return { cat: '程序生成类', note: why };
  // 文件名模式仅对 .txt 生效：厂商 CD/安装盘的 README.TXT、DelList.txt 等是程序自带文件
  if (ext === '.txt') {
    for (const [re, why] of PROG_NAME) if (re.test(name)) return { cat: '程序生成类', note: why };
  }
  // 内容启发：几乎不含中文且较长 → 代码/日志/数据导出
  if (ext === '.txt' && text && text.length > 200) {
    const cjk = (text.slice(0, MAX_CHARS).match(/[\u4e00-\u9fff]/g) || []).length;
    if (cjk / text.slice(0, MAX_CHARS).length < 0.05) return { cat: '程序生成类', note: '无中文的代码/日志/数据类文本' };
  }
  if (text && looksLikeData(text)) return { cat: '数据/词表类', note: '短行清单/词表类内容，非散文文档' };
  return { cat: '人工文档', note: '' };
}

/* ---------------- 打分（v2） ---------------- */
function scoreOne(text) {
  const r = afd.runAnalysis(text);
  const dims = r.dims.map((d, i) => ({
    short: afd.DIMS[i].short, name: afd.DIMS[i].name,
    score: d.score, contrib: afd.DIMS[i].weight * d.score,
  }));
  const top2 = [...dims].sort((a, b) => b.contrib - a.contrib).slice(0, 2)
    .map(d => `${d.short}:${d.score}`).join(' / ');
  const hits = r.hits || [];
  const topHits = hits.slice(0, 3)
    .map(h => ((h.word || '') || (h.quote || '')).replace(/\s+/g, '').slice(0, 12))
    .filter(Boolean).join('、');
  return {
    score: r.score, grade: r.grade.name, dims, hitsCount: hits.length,
    top2, topHits, stats: r.stats, shortText: r.shortText,
    register: r.register, credits: r.credits ? r.credits.credits : 0,
    creditItems: r.credits ? r.credits.items : [],
  };
}

/* ---------------- 主流程 ---------------- */
if (MODE_CHECK) {
  let pass = true;
  const h = afd.runAnalysis(afd.SAMPLES.human);
  const a = afd.runAnalysis(afd.SAMPLES.ai);
  const e = afd.runAnalysis(afd.SAMPLES.eng);
  console.log(`human => ${h.score}（${h.grade.name}）  要求 ≤40`);
  console.log(`ai    => ${a.score}（${a.grade.name}）  要求 ≥41`);
  console.log(`eng   => ${e.score}（${e.grade.name}）  要求 ≥41`);
  if (!(h.score <= 40 && a.score >= 41 && e.score >= 41)) pass = false;
  console.log(pass ? '校准自检通过 ✓' : '校准自检失败 ✗');
  process.exit(pass ? 0 : 1);
}

if (DUMP) {
  pyCmd = probePython();
  const ext = path.extname(DUMP).toLowerCase();
  let text;
  if (ext === '.docx') text = extractDocx(DUMP);
  else text = decodeText(fs.readFileSync(DUMP)).text;
  if (text == null) { console.log('无法解码'); process.exit(1); }
  console.log(`=== 提取文本前 600 字（共 ${text.length} 字符）===`);
  console.log(text.slice(0, 600));
  const sc = scoreOne(text.slice(0, MAX_CHARS));
  console.log(`=== 打分：${sc.score}（${sc.grade}）语域 ${sc.register}，字符数 ${sc.stats.chars} ===`);
  process.exit(0);
}

console.log('探测 Python（用于 docx 提取）…');
pyCmd = probePython();
console.log(pyCmd ? `使用 ${pyCmd} 提取 docx` : '未找到 Python，docx 提取回退 PowerShell');
if (!pyCmd && !fs.existsSync(path.join(__dirname, 'docx-extract.ps1'))) {
  console.error('缺少 batch/docx-extract.ps1 回退脚本'); process.exit(1);
}

/* v1 对比表（若存在） */
const v1Map = new Map();
const v1Csv = path.join(REPORT_DIR, 'ai-flavor-details-v1.csv');
if (fs.existsSync(v1Csv)) {
  const lines = fs.readFileSync(v1Csv, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  for (const line of lines.slice(1)) {
    const m = line.match(/^(\d+),("(?:[^"]|"")*"|[^,]*),/);
    if (m) {
      let p = m[2];
      if (p.startsWith('"')) p = p.slice(1, -1).replace(/""/g, '"');
      const cols = line.split(',');
      const sc = cols[8];
      if (sc && !isNaN(Number(sc))) v1Map.set(p, Number(sc));
    }
  }
  console.log(`已载入 v1 对比数据 ${v1Map.size} 条`);
}

const files = [];
for (const root of ROOTS) {
  console.log('扫描 ' + root + ' …');
  walk(root, files);
}
let list = files;
if (LIMIT > 0) list = files.slice(0, LIMIT);
console.log(`共发现 ${files.length} 个文档${LIMIT ? `，本次处理前 ${list.length} 个` : ''}\n`);

const rows = [];
const t0 = Date.now();
for (let i = 0; i < list.length; i++) {
  const file = list[i];
  const ext = path.extname(file).toLowerCase();
  const type = ext === '.docx' ? 'docx' : (ext === '.txt' ? 'txt' : 'md');
  const row = { file, type, sizeKB: 0, chars: 0, truncated: false, cat: '', note: '',
    score: '', grade: '', dims: null, hitsCount: '', top2: '', topHits: '', ok: true,
    register: '', credits: '', v1: v1Map.get(file) ?? '' };
  try {
    row.sizeKB = Math.round(fs.statSync(file).size / 1024 * 10) / 10;
    let text, enc = '';
    if (ext === '.docx') {
      if (/^~\$/.test(path.basename(file))) { row.ok = false; row.note = 'Word 临时锁文件（非正式文档）'; }
      else if (fs.statSync(file).size === 0) { row.ok = false; row.note = '0 字节空文件'; }
      else text = extractDocx(file);
    } else {
      const d = decodeText(fs.readFileSync(file));
      text = d.text; enc = d.enc || '';
    }
    if (text == null) { row.ok = false; if (!row.note) row.note = '无法解码（非 UTF-8/GB18030 或二进制内容）'; }
    else {
      if (!text.trim()) { row.ok = false; if (!row.note) row.note = '空文件/无正文文本'; }
      else {
        if (text.length > MAX_CHARS) { text = text.slice(0, MAX_CHARS); row.truncated = true; }
        const cls = classify(file, ext, text);
        row.cat = cls.cat; row.note = enc && enc !== 'UTF-8' ? `${cls.note}${cls.note ? '；' : ''}${enc} 编码` : cls.note;
        const sc = scoreOne(text);
        row.chars = sc.stats.chars; row.score = sc.score; row.grade = sc.grade;
        row.dims = sc.dims; row.hitsCount = sc.hitsCount; row.top2 = sc.top2; row.topHits = sc.topHits;
        row.register = sc.register; row.credits = sc.credits;
        if (sc.shortText) row.note = `${row.note}${row.note ? '；' : ''}正文不足 200 字，结果仅供参考`;
      }
    }
  } catch (e) {
    row.ok = false; row.cat = '无法读取';
    row.note = String(e.message || e).replace(/\s+/g, ' ').trim().slice(0, 120);
  }
  rows.push(row);
  if ((i + 1) % 50 === 0 || i === list.length - 1) {
    const sec = Math.round((Date.now() - t0) / 1000);
    process.stdout.write(`\r进度 ${i + 1}/${list.length}（${sec}s）        \n`);
  }
}

fs.mkdirSync(REPORT_DIR, { recursive: true });
writeCsv(rows);
if (!LIMIT) writeReport(rows);
console.log(`\n完成：成功 ${rows.filter(r => r.ok).length} / ${rows.length}，用时 ${Math.round((Date.now() - t0) / 1000)}s`);
console.log('明细：' + path.join(REPORT_DIR, 'ai-flavor-details.csv'));
if (!LIMIT) console.log('报告：' + path.join(REPORT_DIR, 'ai-flavor-report.md'));

/* ---------------- CSV ---------------- */
function csvCell(v) {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function writeCsv(rows) {
  const header = ['序号', '路径', '位置', '类型', '分类', '语域', '大小KB', '字符数', '截断', '总分', 'v1总分', '等级',
    'D1连接词', 'D2开头结尾', 'D3句式重复', 'D4长度规律', 'D5抽象表达', 'D6结构模板', 'D7表达多样性', 'D8虚化限定',
    '可信度抵扣', '命中数', '突出维度', '典型命中', '备注'];
  const lines = [header.join(',')];
  rows.forEach((r, i) => {
    const d = r.dims;
    lines.push([
      i + 1, r.file, r.file.startsWith('E:') ? 'E盘' : 'D盘', r.type, r.ok ? (r.cat || '人工文档') : '无法读取',
      r.register, r.sizeKB, r.chars, r.truncated ? '是' : '否', r.score, r.v1, r.grade,
      d ? d[0].score : '', d ? d[1].score : '', d ? d[2].score : '', d ? d[3].score : '',
      d ? d[4].score : '', d ? d[5].score : '', d ? d[6].score : '', d ? d[7].score : '',
      r.credits, r.hitsCount, r.top2, r.topHits, r.note,
    ].map(csvCell).join(','));
  });
  fs.writeFileSync(path.join(REPORT_DIR, 'ai-flavor-details.csv'), '\uFEFF' + lines.join('\r\n'), 'utf8');
}

/* ---------------- Markdown 报告 ---------------- */
function esc(s) { return String(s == null ? '' : s).replace(/\|/g, '｜').replace(/\n/g, ' '); }
function writeReport(rows) {
  const ok = rows.filter(r => r.ok);
  const human = ok.filter(r => r.cat === '人工文档');
  const prog = ok.filter(r => r.cat === '程序生成类');
  const dataList = ok.filter(r => r.cat === '数据/词表类');
  const nonHuman = ok.filter(r => r.cat !== '人工文档');
  const fail = rows.filter(r => !r.ok);
  const avg = a => a.length ? Math.round(a.reduce((s, r) => s + r.score, 0) / a.length * 10) / 10 : 0;
  const withV1 = human.filter(r => r.v1 !== '');

  const L = [];
  L.push('# AI 味检测报告 V2.1 —— E:\\ 与 D:\\项目资料 文档批量评分');
  L.push('');
  L.push(`- 生成时间：${new Date().toLocaleString('zh-CN', { hour12: false })}`);
  L.push('- 评分引擎：AI 味检测器 **v2.1**（八维度规则引擎；权重与量程由 **91 篇扩充校准集**拟合：30 篇 AI 自生成 + 19 篇真实人写链接 + 4 篇真实 AI（含 2 对「人写原稿+AI 润色」成对样本）+ 28 篇历史工程文档 + 10 篇 mixed）');
  L.push('- v2.1 相对 v2.0：①引用域排除（引号内引语不计作者口吻）；②散文语域 D6 组合计分（单一排版习惯只计半分）；③新增清单体签名与公众号套件信号；④权重/量程在扩充集上重新拟合——真实人写链接样本误报从 5/17 降到 1/19');
  L.push('- **能力边界（如实声明）**：AI 清单体、AI 新闻模仿体、AI 叙事生成体，以及对高水平人写文本的 AI 编辑润色，属当前特征体系的理论天花板，可能漏检；高水平人写议论文（如专业影评）仍可能轻微误报');
  L.push(`- 扫描范围：${ROOTS.join('、')}（仅 .docx / .md / .txt，其余格式按约定跳过）`);
  L.push(`- 评分口径：每篇取前 ${MAX_CHARS} 字（与网页版单次输入上限一致）；超长者已在明细中标注「截断」`);
  L.push('');
  L.push('> 免责声明：本工具通过预设文本规则分析语言风格，仅供参考。AI 味指数不代表文本由 AI 生成的概率，不能作为判断文章作者身份的依据。规范化文体（工程协议、公文、说明书）天然偏「结构化」，已通过语域豁免与反向降权抑制误伤，但 41–55 分区间的工程文档仍建议人工复核后再下结论。');
  L.push('');

  /* 一、总览 */
  L.push('## 一、总览');
  L.push('');
  L.push('| 指标 | 数量 |');
  L.push('|---|---:|');
  L.push(`| 发现文档总数 | ${rows.length} |`);
  L.push(`| 成功打分 | ${ok.length} |`);
  L.push(`| 其中：人工文档 | ${human.length} |`);
  L.push(`| 其中：程序生成类（安装盘/依赖元数据/日志/构建产物等） | ${prog.length} |`);
  L.push(`| 其中：数据/词表类（词库导出、ID 清单、数据表等） | ${dataList.length} |`);
  L.push(`| 无法读取 | ${fail.length} |`);
  L.push('');
  L.push('| 位置 | 文档数 | 成功 | 人工文档 v2 均分 | 同口径 v1 均分 | 程序生成类 v2 均分 |');
  L.push('|---|---:|---:|---:|---:|---:|');
  for (const loc of ['E盘', 'D盘']) {
    const lr = rows.filter(r => r.file.startsWith(loc === 'E盘' ? 'E:' : 'D:'));
    const lok = lr.filter(r => r.ok);
    const lhv1 = lok.filter(r => r.cat === '人工文档' && r.v1 !== '');
    const v1avg = lhv1.length ? Math.round(lhv1.reduce((s, r) => s + r.v1, 0) / lhv1.length * 10) / 10 : '—';
    L.push(`| ${loc} | ${lr.length} | ${lok.length} | ${avg(lok.filter(r => r.cat === '人工文档'))} | ${v1avg} | ${avg(lok.filter(r => r.cat === '程序生成类'))} |`);
  }
  if (withV1.length) {
    L.push('');
    const up = withV1.filter(r => r.score - r.v1 >= 15).length;
    const down = withV1.filter(r => r.v1 - r.score >= 15).length;
    L.push(`> v1/v2 对比（${withV1.length} 篇可对比的人工文档）：v2 均分 ${avg(withV1)} vs v1 均分 ${Math.round(withV1.reduce((s, r) => s + r.v1, 0) / withV1.length * 10) / 10}；显著上调(≥15分) ${up} 篇，显著下调 ${down} 篇，基本持平 ${withV1.length - up - down} 篇。`);
  }
  L.push('');

  /* 二、等级分布 */
  L.push('## 二、AI 味等级分布');
  L.push('');
  L.push('| 等级 | 分数区间 | 人工文档 | 占比 | 程序生成类 | 数据/词表类 |');
  L.push('|---|---|---:|---:|---:|---:|');
  const ranges = ['0–20', '21–40', '41–60', '61–80', '81–100'];
  afd.GRADES.forEach((g, gi) => {
    const h = human.filter(r => r.grade === g.name).length;
    const p = ok.filter(r => r.grade === g.name).length;
    const d = dataList.filter(r => r.grade === g.name).length;
    L.push(`| **${g.name}** | ${ranges[gi]} | ${h} | ${human.length ? Math.round(h / human.length * 100) + '%' : '—'} | ${p} | ${d} |`);
  });
  L.push('');

  /* 二.5 语域分布 */
  L.push('## 二·补、人工文档语域分布');
  L.push('');
  const regs = ['工程', '公文', '散文', '对话', '英文'];
  L.push('| 语域 | 篇数 | 平均分 | 中度以上占比 |');
  L.push('|---|---:|---:|---:|');
  for (const rg of regs) {
    const arr = human.filter(r => r.register === rg);
    if (!arr.length) continue;
    const mid = arr.filter(r => r.score > 40).length;
    L.push(`| ${rg} | ${arr.length} | ${avg(arr)} | ${Math.round(mid / arr.length * 100)}% |`);
  }
  L.push('');
  L.push('> 工程体与公文体已启用豁免与反向降权；其分数高于散文体属正常现象（结构化模板是真实存在的文体特征）。');
  L.push('');

  /* 三、人工文档排行 */
  L.push('## 三、人工文档 · AI 味排行 Top 50');
  L.push('');
  L.push('按总分降序（仅人工文档且正文 ≥500 字；超短文档密度类维度虚高，不参与排行，全量见分组清单与 CSV）。');
  L.push('');
  L.push('| # | 总分 | v1 | 等级 | 文档 | 语域 | 字符数 | 突出维度 | 典型命中 |');
  L.push('|---:|---:|---:|---|---|---|---:|---|---|');
  /* 超短文档（<500字）的密度类维度天然虚高，不参与排行（仍在分组清单中保留分数与标注） */
  const ranked = [...human].filter(r => r.chars >= 500).sort((a, b) => b.score - a.score || b.chars - a.chars);
  ranked.slice(0, 50).forEach((r, i) => {
    L.push(`| ${i + 1} | **${r.score}** | ${r.v1 !== '' ? r.v1 : '—'} | ${r.grade} | ${esc(path.basename(r.file))} | ${r.register} | ${r.chars}${r.truncated ? '（截断）' : ''} | ${esc(r.top2)} | ${esc(r.topHits)} |`);
  });
  L.push('');
  L.push('<details><summary>Top 50 完整路径</summary>');
  L.push('');
  ranked.slice(0, 50).forEach((r, i) => { L.push(`${i + 1}. [${r.score}分] ${r.file}`); });
  L.push('');
  L.push('</details>');
  L.push('');

  /* 四、人工文档全量清单（按目录分组） */
  L.push('## 四、人工文档全量清单（按目录分组，组内按分数降序）');
  L.push('');
  const groupOf = (r) => {
    const root = r.file.startsWith('E:') ? 'E:\\' : 'D:\\项目资料';
    const rel = path.relative(root, r.file).split(path.sep);
    return r.file.startsWith('E:')
      ? (rel.slice(0, 2).join('/') || rel[0] || '(E盘根目录)')
      : (rel[0] || '(D盘根目录)');
  };
  const groups = new Map();
  for (const r of human) {
    const g = groupOf(r);
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(r);
  }
  const groupNames = [...groups.keys()].sort((a, b) => {
    const da = a.startsWith('D:') || a.startsWith('D盘') ? 0 : 1;
    const db = b.startsWith('D:') || b.startsWith('D盘') ? 0 : 1;
    return da - db || a.localeCompare(b, 'zh');
  });
  for (const g of groupNames) {
    const arr = groups.get(g).sort((a, b) => b.score - a.score || b.chars - a.chars);
    L.push(`### ${g}`);
    L.push('');
    L.push(`共 ${arr.length} 篇 · 平均 ${avg(arr)} 分`);
    L.push('');
    L.push('| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |');
    L.push('|---:|---:|---|---|---:|---|---|---|');
    for (const r of arr) {
      const rel = path.relative(path.join(r.file.startsWith('E:') ? 'E:\\' : 'D:\\项目资料', g.includes('/') ? g.split('/').join('\\') : g), r.file);
      L.push(`| ${r.score} | ${r.v1 !== '' ? r.v1 : '—'} | ${r.grade} | ${esc(rel || path.basename(r.file))} | ${r.chars}${r.truncated ? '＊' : ''} | ${r.type} | ${r.register} | ${esc(r.top2)} |`);
    }
    L.push('');
  }
  L.push('> ＊ 表示全文超过 2 万字，仅对前 2 万字评分；「—」表示该文件不在 v1 扫描结果中。');
  L.push('');

  /* 五、程序生成类与数据/词表类汇总 */
  L.push('## 五、程序生成类与数据/词表类文件汇总（已打分，仅供参考）');
  L.push('');
  L.push('以下文件多为软件安装盘说明、Python 依赖元数据、编译产物、设备日志、词库导出、ID 清单等，并非人类写作的散文文档，分数受行结构/词典特征影响较大，无实际文风意义，仅按要求一并列出（全量见 CSV 明细）。');
  L.push('');
  const reasonMap = new Map();
  for (const r of nonHuman) {
    const k = `${r.cat}｜${r.note || '未标注'}`;
    reasonMap.set(k, (reasonMap.get(k) || 0) + 1);
  }
  L.push('| 类别｜来源 | 数量 | 平均分 |');
  L.push('|---|---:|---:|');
  for (const [k, v] of [...reasonMap.entries()].sort((a, b) => b[1] - a[1])) {
    L.push(`| ${esc(k)} | ${v} | ${avg(nonHuman.filter(r => `${r.cat}｜${r.note || '未标注'}` === k))} |`);
  }
  L.push(`| **合计** | **${nonHuman.length}** | **${avg(nonHuman)}** |`);
  L.push('');

  /* 六、无法读取 */
  L.push('## 六、无法读取清单');
  L.push('');
  if (fail.length) {
    L.push('| 文件 | 原因 |');
    L.push('|---|---|');
    for (const r of fail) L.push(`| ${esc(r.file)} | ${esc(r.note)} |`);
  } else {
    L.push('无。');
  }
  L.push('');

  /* 七、方法说明 */
  L.push('## 七、评分口径与方法说明（v2）');
  L.push('');
  L.push('### 八维度与权重（S = Σ 权重×维度分，权重由校准集拟合）');
  L.push('');
  L.push('| 维度 | 权重 | 校准集 AUC | 说明 |');
  L.push('|---|---:|---:|---|');
  const dimDesc = {
    connectors: '「首先/其次/综上所述/值得注意的是」等路标词的散文密度（同一词 500 字内重复加罚）',
    openings: '全文扫描套路开场与收尾（散文体 + 工程体双词库，收尾位置加权）',
    repetition: '「不是A而是B」等二分对照壳模具配额 + 高阈值句首复读/相邻句雷同',
    length: '散文句长变异系数 CV（过低 = 节奏均匀 = AI 向）；短长句交替为人写信号降分',
    abstract: '空泛表达五层词库密度：老黑话/工程AI腔/评义词/拔高八股/模糊归因/对话残留',
    structure: '加粗标签 bullet、箭头步骤链、同构小标题、破折号癖、引号强调、状态符、版本戳等 13 类模板信号',
    rhythm: 'MATTR 词汇多样性（高→AI）、引号/破折号/问句/段首路标词密度',
    syntax: '模糊限定词（HEDGE）、冒号引导句、「通过X实现Y」模板、语气词缺失',
  };
  const v2Auc = [0.635, 0.683, 0.564, 0.883, 0.785, 0.740, 0.889, 0.502];
  afd.DIMS.forEach((d, i) => L.push(`| ${d.name} | ${d.weight} | ${v2Auc[i]} | ${dimDesc[d.key] || ''} |`));
  L.push('');
  L.push('### 等级判定');
  L.push('');
  L.push('| 等级 | 分数区间 |');
  L.push('|---|---|');
  afd.GRADES.forEach((g, i) => L.push(`| ${g.name} | ${ranges[i]} |`));
  L.push('');
  L.push('### 处理规则（v2 新增）');
  L.push('');
  L.push(`1. **预处理分流**：剥离 Markdown 代码块/表格/标题/引用行，语言类维度只对「散文集合」计分，结构类信号对原文计分——消除代码行假阳性与表格稀释。`);
  L.push(`2. **截断采样**：每篇取前 ${MAX_CHARS} 字符参与评分；超长文档已在明细标注。`);
  L.push('3. **docx**：仅提取 `word/document.xml` 正文文本（表格文字计入，页眉页脚不计）；不足 200 字标注「仅供参考」。');
  L.push('4. **编码**：txt/md 先按 UTF-8 严格解码，失败回退 GB18030，仍失败标记「无法读取」。');
  L.push('5. **语域识别**：按表格/编号/代码占比与术语特征判定 工程/公文/散文/对话/英文 五档；工程与公文启用豁免（序数信号、四字格、被动句降权），散文语域下 D6 结构信号采用组合计分（单一排版习惯只计半分）、D1/D6/D7 带语域乘数。');
  L.push('6. **引用域排除（v2.1）**：「」与弯/直引号内的引语不计入作者的连接词与语气特征——修复 AI 文章引用真人口语被当成人写证据的问题。');
  L.push('7. **反向降权**：精确数据/日期/版本号密度、转折与不完美表述、第一人称、口语词、语气词出现 → 每项抵扣 3–5 分（封顶 16 分），保护含真实数据的工程文档。');
  L.push('8. **权重与量程**：8 维权重与分位数校准映射由 91 篇扩充校准集两层搜索拟合。验收：人写 ≤40 占比 98%（47 篇）、可分离 AI 中度以上 77%（26 篇，另 3 类 AI 形态为已知边界）、分离度 35.3、AUC 0.89、成对样本「生阳极方案」人写 28 分 vs AI 润色 45 分。');
  L.push('9. **解读提示**：41–55 分的工程/公文类文档多为文体特征所致，建议结合「典型命中」列人工复核；纯散文类文本 60 分以上才有较强的 AI 参与嫌疑。');
  L.push('');
  L.push('---');
  L.push('*（由 AI 味检测器 v2 批量脚本生成 · 本地运行 · 不上传文本）*');

  fs.writeFileSync(path.join(REPORT_DIR, 'ai-flavor-report.md'), L.join('\n'), 'utf8');
}
