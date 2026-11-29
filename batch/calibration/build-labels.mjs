#!/usr/bin/env node
/* 构造校准集人写基准清单并生成 labels.json
 * 人写基准 = D:\项目资料 下确证 ≤2022 年的历史工程文档（2014-2022，早于生成式 AI 普及）
 * 筛选：白名单项目目录 + 提取正文 800-20000 字 + 去重（同字节数副本只留一份）
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = 'D:\\项目资料';

/* 白名单：确证 2022 年及更早的项目/子目录（文件名或项目名含年代证据） */
const WHITELIST_DIRS = [
  '营口忠旺铝业1.1期',
  '营口忠旺铝业1.2期',
  '营口忠旺铝业2期',
  '索通临邑齐力',
  '白银铅锌厂焙烧2期',
  '中核404',
  '农垦药物碱厂',
  '蓝星纤维干燥机',
  '宁东罐式炉改造',
  '卷烟厂除尘器',
  '中秋1井',
  '煅烧自动加料小车',
  '营口电厂氨区PLC',
];
/* IRAN_SALCO 项目整体为 2018 年前后，但排除发货图片类大文件目录 */
const IRAN_SUBDIRS = ['工作联系', '招投标', '订货相关', '技术文档', '调试相关'];

const SKIP_NAME = /(~\$|UALogFile|DelList|dummy|Trace)/i;

function* walk(dir) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.isSymbolicLink()) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_NAME.test(e.name)) yield* walk(p); }
    else if (e.isFile() && /\.docx?$/i.test(e.name) && !SKIP_NAME.test(e.name)) yield p;
  }
}

const PY_EXTRACT = "import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);sys.stdout.buffer.write(z.read('word/document.xml'))";
function extractDocx(file) {
  const r = spawnSync('python', ['-c', PY_EXTRACT, file], { timeout: 60000, maxBuffer: 256 * 1024 * 1024, encoding: 'buffer' });
  if (r.status !== 0) return null;
  const xml = new TextDecoder('utf-8').decode(r.stdout);
  const lines = xml.split(/<\/w:p>/).map(p =>
    [...p.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(m => m[1]).join(''));
  return lines.join('\n').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
}

const candidates = [];
const seenSize = new Map();
function addDir(dir) {
  for (const f of walk(path.join(ROOT, dir))) {
    const st = fs.statSync(f);
    if (st.size === 0) continue;
    if (seenSize.has(st.size)) continue;            // 同字节副本去重
    const text = extractDocx(f);
    if (text == null || text.length < 800 || text.length > 20000) continue;
    seenSize.set(st.size, f);
    candidates.push({ file: f, chars: text.length, sizeKB: Math.round(st.size / 1024) });
  }
}

for (const d of WHITELIST_DIRS) addDir(d);
for (const s of IRAN_SUBDIRS) addDir(path.join('IRAN_SALCO', s));

candidates.sort((a, b) => a.file.localeCompare(b.file));
console.log(`人写候选（800-20000字，去重后）：${candidates.length} 篇`);
for (const c of candidates) console.log(`  ${String(c.chars).padStart(6)}字 ${c.file.replace(ROOT + '\\', '')}`);

/* ---------------- labels.json ---------------- */
const AI_FILES = fs.readdirSync(path.join(__dirname, 'ai')).filter(f => !f.startsWith('.'));
const REGISTER = {
  tech: '工程', article: '散文', report: '公文', narrative: '散文',
  dialogue: '对话', en: '英文', polish: '散文',
};
const ai = AI_FILES.map(f => {
  const key = f.split('-')[0];
  return { file: path.join(__dirname, 'ai', f), label: 'ai', register: REGISTER[key] || '散文', note: 'AI直出样本' };
});

/* 混合参考档：ZCode/Agent 生成物（确证 AI 生成但体裁特殊，不参与硬验收） */
const MIXED = [
  'E:\\ZCodeProjects\\AI Flavor Detector\\.zcode\\plans\\plan-sess_5b88fe46-7807-422e-8d39-305201cd9d6e.md',
  'E:\\ZCodeProjects\\AI Flavor Detector\\.zcode\\plans\\plan-sess_f6b47584-8fd7-4c64-bd2b-c019849ce974.md',
  'D:\\项目资料\\云南索通\\skills\\KEP2OMC\\SKILL.md',
  'D:\\项目资料\\云南索通\\skills\\PAR2TGD\\SKILL.md',
  'D:\\项目资料\\云南索通\\skills\\SE2KEP\\SKILL.md',
  'D:\\项目资料\\云南索通\\tmp_tag\\TAG\\.zcode\\plans\\plan-sess_14b824f7-9c21-4b67-8b99-e47b718cad02.md',
  'D:\\项目资料\\云南索通\\KEP2OMC_workflow.md',
  'D:\\项目资料\\云南索通\\PAR2TGD_workflow.md',
  'D:\\项目资料\\云南索通\\SE2KEP_workflow.md',
];
const mixed = MIXED.filter(f => fs.existsSync(f)).map(f => ({ file: f, label: 'mixed', register: '对话', note: 'ZCode/Agent 生成物' }));

const labels = {
  description: 'AI味检测器 v2 校准集。ai=AI直出（硬验收正类），human=2014-2022历史工程文档（硬验收负类），mixed=ZCode生成物（参考档，不参与硬验收）',
  builtAt: new Date().toISOString(),
  ai, human: candidates.map(c => ({ file: c.file, label: 'human', register: '工程', note: `≤2022历史文档 ${c.chars}字` })), mixed,
};
fs.writeFileSync(path.join(__dirname, 'labels.json'), JSON.stringify(labels, null, 2), 'utf8');
console.log(`\nlabels.json 已生成：ai ${ai.length} 篇 | human ${labels.human.length} 篇 | mixed ${mixed.length} 篇`);
