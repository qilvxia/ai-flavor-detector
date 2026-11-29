#!/usr/bin/env node
/* 回植脚本：把 batch/afd-core-v2.js 的核心替换进 index.html，
 * 并以标记法从新 index.html 重新生成 batch/afd-core.js（保持 index.html 为唯一规则源） */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlLines = fs.readFileSync(path.join(root, 'index.html'), 'utf8').split('\n');

/* 1. 切分：头（核心注释块之前）+ UI（从「八、可视化渲染」注释块开始） */
const coreStartMarker = /AI 味检测器 v[12]\.0 —— 全部逻辑在本地运行/;
const uiMarker = '八、可视化渲染';
const coreStart = htmlLines.findIndex(l => coreStartMarker.test(l)) - 1; /* /* ==== 行 */
const uiStart = htmlLines.findIndex(l => l.includes(uiMarker)) - 1;
if (coreStart < 0 || uiStart < 0) { console.error('标记未找到', coreStart, uiStart); process.exit(1); }
const head = htmlLines.slice(0, coreStart).join('\n');
const ui = htmlLines.slice(uiStart).join('\n');

/* 2. v2 核心（去掉 Node 导出块） */
const core = fs.readFileSync(path.join(root, 'batch', 'afd-core-v2.js'), 'utf8');
const coreNoExport = core.slice(0, core.indexOf('/* Node 导出 */')).trimEnd();

/* 3. 拼装新 index.html */
const banner = [
  '/* =========================================================',
  ' * AI 味检测器 v2.0 —— 全部逻辑在本地运行，无任何网络请求',
  ' * 八维度规则引擎（6 重构 + 2 统计）+ 反向降权 + 语域识别',
  ' * 权重与校准映射由 batch/calibrate.mjs 拟合（2026-11-14）',
  ' * ========================================================= */'
].join('\n');
fs.writeFileSync(path.join(root, 'index.html'), head + '\n' + banner + '\n' + coreNoExport + '\n\n' + ui);
console.log('index.html 已回植 v2 核心');

/* 4. 标记法重新提取 batch/afd-core.js */
const newLines = fs.readFileSync(path.join(root, 'index.html'), 'utf8').split('\n');
const s = newLines.findIndex(l => l.includes('AI 味检测器 v2.0 评分核心')) - 1;
const e = newLines.findIndex(l => l.includes(uiMarker)) - 1;
const v2core = newLines.slice(s, e).join('\n').trimEnd();
const exportBlock = [
  '',
  '/* Node/CommonJS 导出（供批量脚本使用；浏览器端由 window.AFD 钩子暴露） */',
  "if (typeof module !== 'undefined' && module.exports){",
  '  module.exports = { runAnalysis: runAnalysis, analyzeDims: analyzeDims, buildReportText: buildReportText,',
  '    buildConclusion: buildConclusion, DIMS: DIMS, GRADES: GRADES, gradeOf: gradeOf, SAMPLES: SAMPLES };',
  '}'
].join('\n');
fs.writeFileSync(path.join(root, 'batch', 'afd-core.js'), v2core + '\n' + exportBlock + '\n');
console.log('batch/afd-core.js 已重新提取（标记位置 ' + (s + 1) + '-' + e + '）');
