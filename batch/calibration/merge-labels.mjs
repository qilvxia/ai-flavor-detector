#!/usr/bin/env node
/* 合并扩充校准集：原 labels.json（58 篇）+ human-links/ + ai-links/ + mixed-links/ → labels-v21.json */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = JSON.parse(fs.readFileSync(path.join(__dirname, 'labels.json'), 'utf8'));

const REGISTER_OVERRIDE = {
  'nanshan-original-2011.txt': { label: 'human', register: '工程', note: '2011年人写工程方案 .doc 原稿（成对样本）' },
};

function scanDir(dir, label, defaultRegister, notePrefix) {
  const full = path.join(__dirname, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter(f => !f.startsWith('.')).map(f => {
    const ov = REGISTER_OVERRIDE[f];
    return {
      file: path.join(full, f),
      label: ov ? ov.label : label,
      register: ov ? ov.register : defaultRegister,
      note: ov ? ov.note : `${notePrefix} ${f}`,
    };
  });
}

const labels = {
  description: 'v2.1 扩充校准集：原 58 篇 + 真实人写链接 19 篇 + 真实 AI 4 篇（含 2 对成对样本）+ mixed 1 篇',
  builtAt: new Date().toISOString(),
  ai: [...base.ai, ...scanDir('ai-links', 'ai', '散文', '真实AI样本（用户提供）')],
  human: [...base.human, ...scanDir('human-links', 'human', '散文', '真实人写（用户提供/担保）')],
  mixed: [...base.mixed, ...scanDir('mixed-links', 'mixed', '英文', '参考档（用户提供）')],
};

fs.writeFileSync(path.join(__dirname, 'labels-v21.json'), JSON.stringify(labels, null, 2), 'utf8');
console.log(`labels-v21.json：ai ${labels.ai.length} | human ${labels.human.length} | mixed ${labels.mixed.length} | 合计 ${labels.ai.length + labels.human.length + labels.mixed.length}`);
// 列出新增文件核对
const known = new Set([...base.ai, ...base.human, ...base.mixed].map(e => path.basename(e.file)));
for (const arr of [labels.ai, labels.human, labels.mixed]) {
  for (const e of arr) if (!known.has(path.basename(e.file))) console.log('  新增[' + e.label + ']', path.basename(e.file));
}
