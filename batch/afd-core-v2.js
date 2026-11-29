/* =========================================================
 * AI 味检测器 v2.0 评分核心（开发版，校准后回植 index.html）
 *
 * 相对 v1 的核心变化（依据：三份调研 + 本地盲区诊断）：
 *  1. 预处理分流：剥离代码块/表格/标题/引用行，语言维度只对「散文集合」计分
 *  2. 维度扩展为 8 个：6 个原有维度（词库与公式重构）+ 2 个统计维度
 *  3. 反向降权通道：精确数字/转折表述/第一人称/口语词 抵消 AI 味得分
 *  4. 语域识别器：工程/公文/散文/对话/英文 分档豁免，防止规范化文体误伤
 *  5. 权重与量程由校准集拟合（WEIGHTS / CALIB_KNOTS 校准后写回）
 * ========================================================= */

/* ---------- 通用 ---------- */
function clamp(v, min, max){ return Math.min(max, Math.max(min, v)); }

/* =========================================================
 * 一、词库
 * ========================================================= */

/* D1 模板化连接词（[词, severity 1-3]）——v1 基础上扩充路标词同族 */
var LEX_CONNECTORS = [
  ['首先',2,' Sequential 开场，成串出现即模板化'],['其次',2,''],['再次',2,''],['最后',1,''],
  ['第一，',1,''],['第二，',1,''],['第三，',1,''],
  ['一方面',2,''],['另一方面',2,''],['此外',2,''],['另外',1,''],['同时',1,''],['与此同时',2,''],
  ['因此',1,''],['所以',1,''],['然而',1,''],['但是',1,''],['不过',0,''], /* 不过=口语转折，不计分 */
  ['总之',2,''],['综上',3,''],['综上所述',3,''],['总而言之',3,''],['总的来说',2,''],['总体来看',2,''],['总的来看',2,''],
  ['值得注意的是',3,''],['值得一提的是',3,''],['需要注意的是',3,''],['需要指出的是',3,''],['值得关注的是',3,''],
  ['不可否认',2,''],['毋庸置疑',3,''],['不言而喻',3,''],['众所周知',2,''],['诚然',2,''],
  ['由此可见',3,''],['不难发现',3,''],['可以说',2,''],['换句话说',2,''],['换言之',2,''],
  ['具体来说',2,''],['具体而言',2,''],['更重要的是',2,''],['进一步地',2,''],['在此基础上',2,''],
  ['事实上',1,''],['实际上',1,''],['本质上',2,''],['核心在于',2,''],['关键在于',2,''],
  ['在这个过程中',2,''],['从某种意义上说',2,''],['某种程度上',1,''],['基于以上分析',3,''],
  ['接下来',1,''],['下面我们',2,''],['我们可以看到',2,''],['首先来看',2,''],['一句话总结',3,''],
  ['delve',3,''],['moreover',2,''],['furthermore',2,''],['however',1,''],['in conclusion',3,''],['it is worth noting',3,''],
  ['additionally',2,''],['it is recommended',3,''],['in today\'s',2,'']
];

/* D5 抽象/空泛表达（[词, severity, 说明]）——五层：老黑话/工程AI腔/评义词/拔高八股/模糊归因 */
var LEX_ABSTRACT = [
  /* 老黑话（v1 保留） */
  ['赋能',3,'互联网黑话'],['抓手',3,'互联网黑话'],['闭环',3,'互联网黑话'],['沉淀',2,'互联网黑话'],
  ['对齐',1,'互联网黑话'],['拉通',2,'互联网黑话'],['打通',1,'互联网黑话'],['联动',1,'互联网黑话'],
  ['洞察',2,'商业空话'],['赛道',2,'商业空话'],['心智',2,'商业空话'],['链路',2,'工程AI腔'],
  ['底层逻辑',3,'伪深度'],['顶层设计',2,'伪深度'],['第一性原理',3,'伪深度'],['思维模型',2,'伪深度'],
  ['认知升级',3,'伪深度'],['心智模型',2,'伪深度'],['飞轮效应',2,'伪深度'],['方法论',1,'伪深度'],
  ['颗粒度',2,'互联网黑话'],['触达',2,'商业空话'],['打法',2,'互联网黑话'],['组合拳',2,'互联网黑话'],
  ['护城河',2,'商业空话'],['生态位',2,'商业空话'],['降本增效',2,'公文空话'],['提质增效',2,'公文空话'],
  ['数智化',2,'伪深度'],['新质生产力',3,'公文空话'],['引子',0,''],
  /* 万能大词/空洞修饰 */
  ['助力',2,'万能大词'],['打造',2,'万能大词'],['深耕',2,'万能大词'],['聚焦',1,'万能大词'],
  ['引领',2,'万能大词'],['擘画',3,'万能大词'],['彰显',2,'万能大词'],['凸显',1,'万能大词'],
  ['夯实',2,'万能大词'],['保驾护航',3,'拔高八股'],['砥砺前行',3,'公文空话'],['行稳致远',3,'公文空话'],
  ['全方位',2,'空洞修饰'],['多维度',2,'空洞修饰'],['多层次',2,'空洞修饰'],['系统性',1,'空洞修饰'],
  ['沉浸式',2,'空洞修饰'],['一站式',2,'空洞修饰'],['颠覆性',2,'空洞修饰'],['革命性',2,'空洞修饰'],
  /* 工程 AI 腔（本语料盲区，severity 1-2，靠密度定罪） */
  ['幂等',2,'工程AI腔'],['兜底',2,'工程AI腔'],['优雅停机',2,'工程AI腔'],['开箱即用',2,'工程AI腔'],
  ['强约束',2,'工程AI腔'],['健壮',2,'工程AI腔'],['稳定运行',2,'工程AI腔'],['安全可靠',2,'工程AI腔'],
  ['降低门槛',2,'工程AI腔'],['提升效率',2,'工程AI腔'],['快速定位',1,'工程AI腔'],['一站式解决',3,'工程AI腔'],
  ['确保',1,'工程AI腔'],['稳定性',1,'工程AI腔'],['可靠性',1,'工程AI腔'],['可扩展性',1,'工程AI腔'],
  ['灵活',1,'评义词'],['严格',1,'工程AI腔'],['明确',1,'评义词'],['高效',2,'评义词'],
  /* 评义词/程度副词堆叠 */
  ['至关重要',3,'评义词'],['显著',2,'评义词'],['大幅',2,'评义词'],['极大地',3,'评义词'],
  ['优秀',1,'评义词'],['完美',2,'评义词'],['极致',2,'空洞修饰'],['出色的',2,'评义词'],
  ['高质量的',2,'空洞修饰'],['全面的',1,'空洞修饰'],['深入的',1,'空洞修饰'],['有效的',1,'评义词'],
  /* 拔高八股 */
  ['新篇章',3,'拔高八股'],['里程碑',3,'拔高八股'],['坚实基础',3,'拔高八股'],['有力支撑',3,'拔高八股'],
  ['注入新的活力',3,'拔高八股'],['新标杆',3,'拔高八股'],['新台阶',2,'拔高八股'],['奠定基础',2,'拔高八股'],
  ['翻开新的一页',3,'拔高八股'],['划时代',3,'拔高八股'],['全新格局',3,'拔高八股'],
  /* 模糊归因（无源引用） */
  ['研究表明',3,'模糊归因'],['数据显示',2,'模糊归因'],['有专家指出',3,'模糊归因'],['业内人士',3,'模糊归因'],
  ['据观察',2,'模糊归因'],['据报道',2,'模糊归因'],['业界普遍认为',3,'模糊归因'],['据了解',2,'模糊归因'],
  ['大量实践证明',3,'模糊归因'],['有学者认为',3,'模糊归因'],
  /* 对话残留 */
  ['希望这对你有帮助',3,'对话残留'],['希望对你有帮助',3,'对话残留'],['希望这份指南',2,'对话残留'],
  ['以下是关于',2,'对话残留'],['截至我的知识',3,'对话残留'],['欢迎随时告诉我',3,'对话残留'],
  ['如有疑问请',2,'对话残留'],['请收好',2,'对话残留'],['让我们一起',2,'对话残留'],
  /* 英文 AI register */
  ['seamless',2,'英文AI词'],['seamlessly',2,'英文AI词'],['robust',1,'英文AI词'],['leverage',2,'英文AI词'],
  ['comprehensive',1,'英文AI词'],['crucial',2,'英文AI词'],['pivotal',2,'英文AI词'],['foster',2,'英文AI词'],
  ['delve',3,'英文AI词'],['tapestry',3,'英文AI词']
];

/* D2 开场（全文扫描）——散文体 + 工程体 */
var PAT_OPENINGS = [
  /在当今[^。]{0,12}时代/g, /在数字化[^。]{0,10}的?(今天|当下|时代)/g, /随着[^。]{2,18}的(不断发展|深入|推进|普及)/g,
  /在[^。]{2,14}的?(背景|浪潮|趋势)下/g, /近年来[^，。]{2,12}(，|、)?[^。]{0,20}(日益|愈发|越来越)/g,
  /作为[^。]{2,16}的(重要)?组成部分/g, /放眼当下/g, /在这个[^。]{2,10}的时代/g, /在信息爆炸的[^。]{0,8}里/g,
  /有没有想过/g, /你有没有(过|发现|想过|注意到)/g, /不知道你(有没有|是否)/g, /让我们(一起来|看看|先)/g,
  /随着经济的快速发展/g, /众所周知/g, /在[^。]{2,10}的今天/g, /走进[^。]{2,8}，你会发现/g, /提到[^。]{2,8}，(很多人|大家)/g,
  /坦白(说|讲)/g, /说实话，/g, /先说结论/g, /开门见山/g, /家人们/g, /朋友们，/g, /说白了/g,
  /Let'?s dive in/gi, /In today'?s/gi, /Have you ever (wondered|noticed)/gi
];
var PAT_ENDINGS = [
  /让我们拭目以待/g, /拭目以待/g, /未来可期/g, /任重道远/g, /值得我们深思/g, /引发(我们)?(深思|思考)/g,
  /让我们一起/g, /相信在[^。]{2,12}的努力下/g, /我们有理由相信/g, /站在新的起点上/g, /展望未来/g,
  /前景广阔/g, /大有可为/g, /充满无限可能/g, /让我们共同期待/g, /踏上新的征程/g,
  /写在最后/g, /以上就是(全部|今天|本文)/g, /希望(这份|这篇|对你|能帮|以上)/g, /欢迎(分享|留言|交流|点赞|补充)/g,
  /共勉/g, /与君共勉/g, /祝你[^。]{2,8}(顺利|愉快)/g, /Stay tuned/gi
];
/* 工程体开场（仅统计前 600 字） */
var PAT_ENG_OPEN = /本文(档|档介绍|档描述|将|旨在)|本手册|本方案|本规范|适用(范围|于)|编制目的|项目背景|总体要求|建设目标|总体方案|背景(与|及)目标/g;
/* 工程体收尾（仅统计后 600 字） */
var PAT_ENG_END = /后续(可|将)(扩展|演进|完善|优化)|为[^。]{2,14}打下(坚实)?基础|至此(，)?完成|以上便是|为[^。]{2,14}提供有力支撑|后续版本|后续计划|如有(其他)?(问题|疑问)|请联系(我们|值班)/g;

/* D3 句式模具（配额制：quota 0 = 出现即违规；quota 1 = 首次免费）——扩充二分对照壳 */
var MOLDS = [
  { re: /不是[^，。]{1,14}，而是[^。]{1,24}/g, quota: 0, name: '不是A而是B' },
  { re: /并非[^，。]{1,14}，?而是[^。]{1,24}/g, quota: 0, name: '并非A而是B' },
  { re: /不只是[^，。]{1,12}，?更是[^。]{1,22}/g, quota: 0, name: '不只是A更是B' },
  { re: /不(仅仅)?是[^，。]{1,14}，?更是[^。]{1,22}/g, quota: 0, name: '不仅A更是B' },
  { re: /不在于[^，。]{1,14}，?而在于[^。]{1,22}/g, quota: 0, name: '不在于A而在于B' },
  { re: /与其说[^，。]{1,14}，?不如说[^。]{1,22}/g, quota: 0, name: '与其说A不如说B' },
  { re: /无论是[^，。]{1,12}还是[^，。]{1,12}(，|、)?(无论是|还是|都|均)/g, quota: 1, name: '无论是A还是B' },
  { re: /既[^，。]{1,10}又[^，。]{1,10}还[^，。]{1,10}/g, quota: 1, name: '既A又B还C' },
  { re: /通过[^，。]{2,16}，(实现|提供|达成|确保|提升|完成)[^。]{1,20}/g, quota: 1, name: '通过A实现B' },
  { re: /不仅[^，。]{1,12}，而且[^。]{1,20}/g, quota: 1, name: '不仅A而且B' },
  { re: /从[^，。]{2,10}到[^，。]{2,10}，?(从|到|都|无不)/g, quota: 1, name: '虚假范围从A到B' },
  { re: /表面(上)?是[^，。]{1,12}，?(实际上|本质上是|内核是)[^。]{1,20}/g, quota: 1, name: '表面A本质B' },
  { re: /这让[^。]{2,18}(更加|愈发|变得)/g, quota: 1, name: '这让A更B' },
  { re: /不是[^，。]{2,10}的问题，?是[^。]{1,20}的问题/g, quota: 1, name: '不是A问题是B' }
];
/* 英文 AI 句式 */
var MOLDS_EN = [
  { re: /\bnot only\b[^.]{1,60}\bbut also\b/gi, quota: 1, name: 'not only but also' },
  { re: /\bit'?s not about\b[^.]{1,50}\b(it'?s about|but rather)\b/gi, quota: 0, name: "it's not about X it's about Y" },
  { re: /\bdesigned to\b/gi, quota: 1, name: 'designed to' },
  { re: /\b(seamlessly|effortlessly|blazing(ly)? fast)\b/gi, quota: 1, name: 'AI adverb' },
  { re: /\bIn today'?s\b[^.]{0,50}\bworld\b/gi, quota: 0, name: "In today's world" },
  { re: /\bplays a (crucial|vital|key) role\b/gi, quota: 0, name: 'plays a crucial role' }
];

/* 中文语气词（反向信号 + D8） */
var MOOD_WORDS = ['呀','吧','呢','啊','嘛','哦','哈','呗','啦','哟','诶','嘿'];

/* v1 豁免词保留 */
var EXEMPTIONS = ['一丝不苟','纹丝不动'];

/* =========================================================
 * 二、维度与等级定义（权重由校准集拟合后写回）
 * ========================================================= */
var DIMS = [
  { key:'connectors', name:'模板化连接词', short:'连接词', weight:0.019, color:'#6366f1' },
  { key:'openings',   name:'套路化开头结尾', short:'开头结尾', weight:0.019, color:'#0ea5e9' },
  { key:'repetition', name:'句式重复程度', short:'句式重复', weight:0.045, color:'#f59e0b' },
  { key:'length',     name:'句长规律性', short:'长度规律', weight:0.399, color:'#10b981' },
  { key:'abstract',   name:'抽象空泛表达', short:'抽象表达', weight:0.347, color:'#ef4444' },
  { key:'structure',  name:'结构化模板', short:'结构模板', weight:0.034, color:'#8b5cf6' },
  { key:'rhythm',     name:'表达多样性', short:'表达多样性', weight:0.117, color:'#d946ef' },
  { key:'syntax',     name:'虚化限定', short:'虚化限定', weight:0.019, color:'#f97316' }
];
var GRADES = [
  { max:20,  name:'自然表达',  hex:'#22c55e', desc:'模板化特征较少，整体表达自然流畅。' },
  { max:40,  name:'轻微 AI 味', hex:'#84cc16', desc:'存在少量模式化表达，整体在自然范围内。' },
  { max:60,  name:'中度 AI 味', hex:'#f59e0b', desc:'存在比较明显的模板化表达。' },
  { max:80,  name:'浓厚 AI 味', hex:'#f97316', desc:'存在多种机械化表达特征。' },
  { max:100, name:'重度 AI 味', hex:'#ef4444', desc:'模板化表达特征高度集中。' }
];
function gradeOf(score){
  for (var i = 0; i < GRADES.length; i++){ if (score <= GRADES[i].max) return GRADES[i]; }
  return GRADES[GRADES.length-1];
}

/* v2.1 引擎配置（开关与阈值由 batch/calibrate.mjs 在扩充校准集上搜索后固化） */
var ENGINE_CONFIG = {
  proseComboD6: true,   /* 散文语域 D6 组合计分：结构信号 <3 类时只计半分 */
  listicleSignal: true, /* 清单体签名开关（AI 清单/调研输出形态） */
  quoteExclusion: true, /* 引用域排除：引号内文本不计入作者语气/连接词 */
  proseMul: { d1: 0.6, d6: 0.7, d7: 0.8 },  /* 散文语域维度乘数 */
  listicleShortLen: 16, /* 清单体：短行判定上限（字符） */
  listicleRatio: 0.35   /* 清单体：冒号/箭头引导行占比阈值 */
};

/* 校准映射：把加权原始分映射到最终分（v2.1，2026-11-15 由 91 篇扩充校准集拟合，见 batch/calibrate.mjs） */
var CALIB_KNOTS = [[0,0],[4.9,10.5],[14.1,30],[20.1,41],[61.4,65.8],[81.6,90],[100,100]];
function applyCalib(s){
  if (!CALIB_KNOTS || CALIB_KNOTS.length < 2) return s;
  if (s <= CALIB_KNOTS[0][0]) return CALIB_KNOTS[0][1];
  for (var i = 1; i < CALIB_KNOTS.length; i++){
    if (s <= CALIB_KNOTS[i][0]){
      var a = CALIB_KNOTS[i-1], b = CALIB_KNOTS[i];
      return a[1] + (s - a[0]) / (b[0] - a[0]) * (b[1] - a[1]);
    }
  }
  return CALIB_KNOTS[CALIB_KNOTS.length-1][1];
}

/* =========================================================
 * 三、文本工具
 * ========================================================= */
function displayLen(s){ return s ? s.length : 0; }
function cjkCount(s){ var m = s.match(/[\u4e00-\u9fff]/g); return m ? m.length : 0; }

/* ---------- 预处理分流：行分类（P0 核心） ---------- */
function preprocess(text){
  var lines = String(text).replace(/\r\n?/g, '\n').split('\n');
  var proseLines = [], headings = [], boldBullets = [], arrowLines = [];
  var stats = { total: lines.length, code: 0, table: 0, heading: 0, quote: 0, list: 0, empty: 0, prose: 0 };
  var inCode = false;
  for (var i = 0; i < lines.length; i++){
    var line = lines[i];
    if (/^\s*(```|~~~)/.test(line)){ inCode = !inCode; stats.code++; continue; }
    if (inCode){ stats.code++; continue; }
    if (!line.trim()){ stats.empty++; continue; }
    if (/^\s{0,3}#{1,6}\s+\S/.test(line) || /^\s*=+\s*$/.test(line)){
      stats.heading++; headings.push(line.trim()); continue;
    }
    if (/^\s*>/.test(line)){ stats.quote++; continue; }
    if (/^\s*\|.*\|\s*$/.test(line) || (line.split('|').length >= 3 && line.indexOf('|') > 0)){
      stats.table++; continue;
    }
    if (/^\s*([-*_]\s*){3,}$/.test(line)){ stats.empty++; continue; }
    /* 列表项：作为散文计分，同时记录模板 bullet */
    var mList = line.match(/^\s*([-*+•·]|\d{1,2}[.、)]|[①②③④⑤⑥⑦⑧⑨⑩])\s*(.+)$/);
    if (mList){
      stats.list++;
      var body = mList[2];
      proseLines.push(body);
      if (/^\*\*[^*]{1,24}\*\*[：:]/.test(body)) boldBullets.push(body);
      if (/[→↓←]|<\/?code>/.test(body) || /[①②③④⑤⑥⑦⑧⑨⑩]/.test(line)) arrowLines.push(line);
      continue;
    }
    if (/[→↓←]/.test(line)) arrowLines.push(line);
    stats.prose++;
    proseLines.push(line.trim());
  }
  return {
    prose: proseLines.join('\n'),
    proseChars: proseLines.join('').replace(/\s/g, '').length,
    totalChars: String(text).replace(/\s/g, '').length,
    headings: headings, boldBullets: boldBullets, arrowLines: arrowLines, stats: stats,
    lineTexts: proseLines,
    hasMarkdown: stats.code + stats.table + stats.heading > 0
  };
}

/* 分句（对散文集合）：按 。！？；!?; 和「句号+空白」切（兼容英文，避免误切小数） */
function splitSentences(text){
  var s = String(text).replace(/\r\n?/g, '\n');
  var out = [], buf = '';
  for (var i = 0; i < s.length; i++){
    var c = s.charAt(i);
    if (c === '\n'){ if (buf.trim()) out.push(buf.trim()); buf = ''; continue; }
    buf += c;
    var isCnEnd = (c === '。' || c === '！' || c === '？' || c === '；' || c === '!' || c === '?' || c === ';');
    var isEnEnd = (c === '.' && (i + 1 >= s.length || s.charAt(i + 1) === ' ' || s.charAt(i + 1) === '\n'));
    if (isCnEnd || isEnEnd){
      if (buf.trim()) out.push(buf.trim());
      buf = '';
    }
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}
function splitParagraphs(text){
  var parts = String(text).split(/\n+/); var out = [];
  for (var i = 0; i < parts.length; i++){ var s = parts[i].trim(); if (s) out.push(s); }
  return out;
}

/* 引用区间：「」/弯引号成对提取 + 直引号交替配对（用于引用域排除） */
function quotedSpansOf(s){
  var spans = [], re = /[「“]([^」”]{0,120})[」”]/g, m;
  while ((m = re.exec(s)) !== null) spans.push([m.index, m.index + m[0].length]);
  var dq = [], i = s.indexOf('"');
  while (i !== -1){ dq.push(i); i = s.indexOf('"', i + 1); }
  for (i = 0; i + 1 < dq.length; i += 2) spans.push([dq[i], dq[i + 1] + 1]);
  return spans;
}
function inSpans(spans, pos){
  for (var i = 0; i < spans.length; i++){ if (pos >= spans[i][0] && pos < spans[i][1]) return true; }
  return false;
}

/* ---------- 语域识别 ---------- */
function detectRegister(text, pp){
  var cjk = cjkCount(text);
  var lower = text.toLowerCase();
  if (cjk / Math.max(1, text.length) < 0.05) return '英文';
  var engScore = 0;
  if (pp.stats.table >= 2) engScore += 2;
  if (pp.stats.code >= 2) engScore += 2;
  if (pp.stats.list >= 5 && pp.stats.list / Math.max(1, pp.stats.prose + pp.stats.list) > 0.35) engScore += 2;
  if (/^(本文|本手册|本规范|本方案)/m.test(text)) engScore += 1;
  if (/部署|配置|接口|服务器|数据库|PLC|DCS|组态|变频|仪表|管线|阀/.test(text)) engScore += 1;
  if (engScore >= 4) return '工程';
  var gongwen = 0;
  if (/[（(][一二三四五][)）]/g.test(text)) gongwen += 1;
  var g3 = text.match(/一是[^。；]{2,20}；二是/g); if (g3 && g3.length >= 1) gongwen += 2;
  if (/会议|传达|贯彻|落实|精神|要求|各单位|为进一步/.test(text)) gongwen += 1;
  if (gongwen >= 3) return '公文';
  var you = (text.match(/你|您/g) || []).length;
  if (you > 8 && you / Math.max(1, cjk) > 0.02) return '对话';
  return '散文';
}

/* ---------- 词典扫描 + 区间去重（v1 机制保留） ---------- */
function makeRegistry(){ return { taken: [] }; }
function tryTake(reg, start, end){
  for (var i = 0; i < reg.taken.length; i++){
    if (start < reg.taken[i][1] && end > reg.taken[i][0]) return false;
  }
  reg.taken.push([start, end]); return true;
}
function scanLexicon(text, lex, reg, dim, type, hits, skipSpans){
  var raw = 0;
  for (var i = 0; i < lex.length; i++){
    var word = lex[i][0], sev = lex[i][1], tip = lex[i][2] || '';
    if (!sev) continue;
    var idx = 0, pos;
    while ((pos = text.indexOf(word, idx)) !== -1){
      if (skipSpans && skipSpans.length && inSpans(skipSpans, pos)){ idx = pos + word.length; continue; }
      if (!reg || tryTake(reg, pos, pos + word.length)){
        raw += sev;
        hits.push({ dim: dim, type: type, word: word, start: pos, end: pos + word.length,
          severity: sev, reason: tip || '模板化表达', tip: tip, quote: text.substr(Math.max(0, pos - 6), word.length + 12) });
      }
      idx = pos + word.length;
    }
  }
  return raw;
}

/* 密度→分数（free=免罚密度/千字，full=满分密度/千字） */
function densityScore(rawSev, chars, free, full){
  if (chars < 50) return 0;
  var d = rawSev / chars * 1000;
  return clamp(Math.round((d - free) / (full - free) * 100), 0, 100);
}

/* =========================================================
 * 四、八维度分析器
 * ========================================================= */

/* D1 连接词：散文密度 + 500 字窗内同词重复加罚；引用域内的连接词不计（那是引语，不是作者口吻） */
function analyzeConnectors(ctx){
  var hits = [], text = ctx.prose;
  var spans = ENGINE_CONFIG.quoteExclusion ? ctx.quoteSpans : null;
  var raw = scanLexicon(text, LEX_CONNECTORS, ctx.registry, 0, 'connectors', hits, spans);
  /* 同词 500 字窗内出现 ≥2 次加罚 */
  var seen = {};
  for (var i = 0; i < hits.length; i++){
    var w = hits[i].word, key = w;
    if (seen[key] === undefined){ seen[key] = [hits[i].start]; continue; }
    var arr = seen[key], dup = false;
    for (var j = 0; j < arr.length; j++){ if (Math.abs(arr[j] - hits[i].start) < 500){ dup = true; break; } }
    if (dup){ raw += hits[i].severity * 1.5; }
    arr.push(hits[i].start);
  }
  var score = densityScore(raw, ctx.pp.proseChars, 1.0, 8.0);
  if (ctx.register === '散文') score = Math.round(score * ctx.cfg.proseMul.d1);
  return { score: score, hits: hits,
    evidence: '连接词密度 ' + (raw / Math.max(1, ctx.pp.proseChars) * 1000).toFixed(1) + '/千字' };
}

/* D2 开头结尾：全文扫描（散文体+工程体分区加权） */
function analyzeOpenings(ctx){
  var hits = [], text = ctx.text, raw = 0;
  var reg2 = makeRegistry();
  var i, m;
  for (i = 0; i < PAT_OPENINGS.length; i++){
    PAT_OPENINGS[i].lastIndex = 0;
    while ((m = PAT_OPENINGS[i].exec(text)) !== null){
      if (tryTake(reg2, m.index, m.index + m[0].length)){
        raw += 3; hits.push({ dim: 1, type: 'opening', word: m[0], start: m.index, end: m.index + m[0].length,
          severity: 3, reason: '套路化开场', tip: '套路化开场', quote: text.substr(m.index, 24) });
      }
    }
  }
  for (i = 0; i < PAT_ENDINGS.length; i++){
    PAT_ENDINGS[i].lastIndex = 0;
    while ((m = PAT_ENDINGS[i].exec(text)) !== null){
      var inEnd = m.index > text.length * 0.7;
      if (tryTake(reg2, m.index, m.index + m[0].length)){
        raw += inEnd ? 4.5 : 2;
        hits.push({ dim: 1, type: 'ending', word: m[0], start: m.index, end: m.index + m[0].length,
          severity: 3, reason: inEnd ? '套路化收尾' : '套话插叙', tip: '套路化收尾', quote: text.substr(m.index, 24) });
      }
    }
  }
  /* 工程体开场/收尾（分区限定，防止全文误伤） */
  var head = text.slice(0, 600), tail = text.slice(Math.max(0, text.length - 600));
  var engHits = 0;
  PAT_ENG_OPEN.lastIndex = 0;
  while ((m = PAT_ENG_OPEN.exec(head)) !== null){ engHits++; hits.push({ dim: 1, type: 'eng-opening', word: m[0], start: m.index, end: m.index + m[0].length, severity: 1, reason: '工程体程式开场', tip: '', quote: head.substr(m.index, 20) }); }
  PAT_ENG_END.lastIndex = 0;
  while ((m = PAT_ENG_END.exec(tail)) !== null){ engHits++; hits.push({ dim: 1, type: 'eng-ending', word: m[0], start: m.index, end: m.index + m[0].length, severity: 1, reason: '工程体程式收尾', tip: '', quote: tail.substr(m.index, 20) }); }
  raw += Math.min(engHits, 4) * 1.5; /* 工程体程式封顶，防误伤 */
  var score = clamp(Math.round(raw * 4.2), 0, 100);
  return { score: score, hits: hits, evidence: '开场/收尾套路命中 ' + hits.length + ' 处' };
}

/* D3 句式重复：模具配额为核心（实测 AUC 0.64），结构复读仅保留高阈值信号 */
function analyzeRepetition(ctx){
  var hits = [], text = ctx.prose;
  var violations = 0, i, m;
  var molds = ctx.register === '英文' ? MOLDS_EN : MOLDS;
  for (i = 0; i < molds.length; i++){
    var count = 0; molds[i].re.lastIndex = 0;
    while ((m = molds[i].re.exec(text)) !== null){
      count++;
      if (count > molds[i].quota){
        violations++;
        hits.push({ dim: 2, type: 'mold', word: m[0].slice(0, 18), start: m.index, end: m.index + m[0].length,
          severity: 2, reason: '句式模具「' + molds[i].name + '」超配额', tip: '二分对照壳/固定句式', quote: text.substr(m.index, 24) });
      }
    }
  }
  var sentences = ctx.sentences;
  /* 同构句首复读：单一 2 字头占比 ≥35% 且句数 ≥8 才计（防工程文档编号噪声） */
  if (sentences.length >= 8){
    var heads = {}, total = 0;
    for (i = 0; i < sentences.length; i++){
      var head = sentences[i].replace(/[^\u4e00-\u9fffa-zA-Z0-9]/g, '').slice(0, 2);
      if (head.length < 2) continue;
      heads[head] = (heads[head] || 0) + 1; total++;
    }
    var topShare = 0;
    for (var k in heads){ if (heads[k] / total > topShare) topShare = heads[k] / total; }
    if (topShare >= 0.35) violations++;
  }
  /* 相邻句雷同：仅当 ≥5 对才计（实测人写技术文档成对并行条款多，阈值抬高） */
  var simPairs = 0;
  for (i = 1; i < sentences.length; i++){
    var a = sentences[i-1], b = sentences[i];
    var la = a.length, lb = b.length;
    if (la < 8 || lb < 8) continue;
    if (Math.abs(la - lb) / Math.max(la, lb) <= 0.12){
      if (a.slice(0, 2) === b.slice(0, 2) || a.slice(-2) === b.slice(-2)) simPairs++;
    }
  }
  if (simPairs >= 5) violations += Math.min(Math.floor(simPairs / 5), 2);
  var score = clamp(violations * 24, 0, 100);
  return { score: score, hits: hits, evidence: '句式违规 ' + violations + ' 处（含雷同对 ' + simPairs + '）' };
}

/* D4 句长规律：散文句长 CV（v1 语义保留，对象改为散文集合） */
function analyzeSentenceLength(ctx){
  var sentences = ctx.sentences;
  if (sentences.length < 4) return { score: 0, hits: [], evidence: '句子不足 4 句，跳过' };
  var lens = [], i;
  for (i = 0; i < sentences.length; i++) lens.push(sentences[i].replace(/\s/g, '').length);
  var sum = 0; for (i = 0; i < lens.length; i++) sum += lens[i];
  var mean = sum / lens.length;
  if (mean <= 0) return { score: 0, hits: [], evidence: '' };
  var varSum = 0; for (i = 0; i < lens.length; i++) varSum += (lens[i] - mean) * (lens[i] - mean);
  var cv = Math.sqrt(varSum / lens.length) / mean;
  var score = clamp(Math.round((0.55 - cv) / 0.20 * 100), 0, 100);
  /* 短长交替（人写强信号）→ 降分 */
  var alt = 0;
  for (i = 1; i < sentences.length; i++){
    var wasShort = lens[i-1] <= 12, wasLong = lens[i-1] >= 40;
    var isShort = lens[i] <= 12, isLong = lens[i] >= 40;
    if ((wasShort && isLong) || (wasLong && isShort)) alt++;
  }
  if (alt >= 3) score = Math.round(score * 0.5);
  else if (alt >= 2) score = Math.round(score * 0.7);
  return { score: score, hits: [], evidence: '句长变异系数 CV=' + cv.toFixed(2) + (alt ? '，短长交替 ' + alt + ' 次' : '') };
}

/* D5 抽象空泛表达：五层词库密度 */
function analyzeAbstractWords(ctx){
  var hits = [];
  var spans = ENGINE_CONFIG.quoteExclusion ? ctx.quoteSpans : null;
  var raw = scanLexicon(ctx.prose, LEX_ABSTRACT, ctx.registry, 4, 'abstract', hits, spans);
  var score = densityScore(raw, ctx.pp.proseChars, 0.8, 7.0);
  return { score: score, hits: hits,
    evidence: '空泛表达密度 ' + (raw / Math.max(1, ctx.pp.proseChars) * 1000).toFixed(1) + '/千字' };
}

/* D6 结构化模板：v1 信号修复 + 三类新信号（对原文计） */
function analyzeStructure(ctx){
  var signals = 0, details = [];
  var text = ctx.text, pp = ctx.pp;
  var proseParas = ctx.proseParagraphs;
  /* 1. 序数三件套（散文集合内） */
  if (/首先/.test(ctx.prose) && (/其次|再次/.test(ctx.prose)) && (/最后|综上所述|总而言之/.test(ctx.prose))){ signals++; details.push('序数三件套'); }
  /* 2. 骑墙三件套 */
  if (/一方面/.test(ctx.prose) && /另一方面/.test(ctx.prose) && (/总的来说|总之|综上所述/.test(ctx.prose))){ signals++; details.push('骑墙三件套'); }
  /* 3. 段首序数占比（含数字编号，工程体豁免降权） */
  var ordHeads = 0;
  for (var i = 0; i < proseParas.length; i++){
    if (/^(首先|其次|再次|最后|第一|第二|第三|另外|此外|同时)/.test(proseParas[i])) ordHeads++;
  }
  var ordRatio = proseParas.length ? ordHeads / proseParas.length : 0;
  if (ordRatio > 0.6 && proseParas.length >= 4){ signals++; details.push('段首序数占比 ' + Math.round(ordRatio * 100) + '%'); }
  /* 4. 分点行占比（分母 = 全部实义行，修复 v1 稀释） */
  var substantive = pp.stats.prose + pp.stats.list;
  var listRatio = substantive ? pp.stats.list / substantive : 0;
  if (pp.stats.list >= 3 && listRatio > 0.5){ signals++; details.push('分点行占比 ' + Math.round(listRatio * 100) + '%'); }
  /* 5. 收尾总结套话（后 25%） */
  var tail = text.slice(Math.max(0, Math.floor(text.length * 0.75)));
  if (/综上所述|总而言之|总的来说|小结|写在最后|总结一下/.test(tail)){ signals++; details.push('收尾总结套话'); }
  /* 6. 四字顿号排比 */
  var dun = ctx.prose.match(/[\u4e00-\u9fff]{2,6}(、[\u4e00-\u9fff]{2,6}){2,}/g) || [];
  if (dun.length >= 1){ signals++; details.push('顿号排比 ×' + dun.length); }
  /* 7. 破折号解释癖（密度计） */
  var dashes = (text.match(/——/g) || []).length + (text.match(/—/g) || []).length * 0.5;
  var dashDensity = dashes / Math.max(1, pp.totalChars) * 1000;
  if (dashDensity > 1.2 && dashes >= 3){ signals++; details.push('破折号密度 ' + dashDensity.toFixed(1) + '/千字'); }
  /* 8. 加粗标签 bullet 模板（AI 协作工程文档标志） */
  if (pp.boldBullets.length >= 4 || (pp.boldBullets.length >= 2 && pp.stats.list && pp.boldBullets.length / pp.stats.list > 0.4)){
    signals++; details.push('加粗标签 bullet ×' + pp.boldBullets.length);
  }
  /* 9. 箭头/编号步骤链 */
  if (pp.arrowLines.length >= 3){ signals++; details.push('箭头步骤链 ×' + pp.arrowLines.length); }
  /* 10. 同构小标题 */
  if (pp.headings.length >= 4){
    var stripped = pp.headings.map(function(h){ return h.replace(/^#{1,6}\s*/, '').replace(/^[\d一二三四五六七八九十]+[.、章节部分\s]*/, ''); });
    var lens2 = stripped.map(function(s){ return s.replace(/\s/g, '').length; });
    var sameLen = 0;
    for (i = 1; i < lens2.length; i++){ if (Math.abs(lens2[i] - lens2[i-1]) <= Math.max(2, lens2[i] * 0.25)) sameLen++; }
    if (sameLen >= 3 && sameLen / (lens2.length - 1) > 0.6){ signals++; details.push('同构小标题'); }
  }
  /* 11. 引号强调癖 */
  var quotes = (text.match(/[“"][^”"]{2,12}[”"]/g) || []).length + (text.match(/「[^」]{2,12}」/g) || []).length;
  if (quotes >= 6){ signals++; details.push('引号强调 ×' + quotes); }
  /* 12. emoji/状态符 */
  var emojis = (text.match(/[✅✔★☆⚠️🚀💡🔥⭐✨📌✓]/g) || []).length;
  if (emojis >= 3){ signals++; details.push('状态符/emoji ×' + emojis); }
  /* 13. 版本戳注记 */
  var stamps = (text.match(/[（(](V?\d+\.\d+|定稿|终稿|修订版?[^)]{0,6})[)）]/g) || []).length + (text.match(/20\d{2}[年.-]\d{1,2}[月.-]\d{1,2}?(定稿|版)?/g) || []).length;
  if (stamps >= 5){ signals++; details.push('版本戳注记 ×' + stamps); }
  /* 14. 清单体签名（AI 清单/调研/方案输出形态，散文语域专用） */
  if (ctx.cfg.listicleSignal && ctx.register === '散文'){
    var subLines = pp.lineTexts;
    if (subLines && subLines.length >= 10){
      var shortN = 0, leadN = 0;
      for (i = 0; i < subLines.length; i++){
        var LL = subLines[i].replace(/\s/g, '');
        if (LL.length > 0 && LL.length <= ctx.cfg.listicleShortLen) shortN++;
        if (/^[^，。；：]{1,14}[：:]/.test(LL) || /[→↓]/.test(LL)) leadN++;
      }
      var shortRatio = shortN / subLines.length, leadRatio = leadN / subLines.length;
      if (shortRatio >= 0.45 && leadRatio >= ctx.cfg.listicleRatio){ signals++; details.push('清单体签名 ' + Math.round(leadRatio * 100) + '%'); }
    }
  }
  /* 15. 公众号套件（一句总结式收尾 + 成体系小标题） */
  if (/(一句总结|总结一下[:：]|写在最后)/.test(tail) && pp.headings.length >= 4){ signals++; details.push('公众号套件'); }
  var score = clamp(Math.round(signals * 16 + Math.min(dun.length, 5) * 2), 0, 100);
  /* 工程体豁免：编号/序数类信号天然偏高，整体下调 */
  if (ctx.register === '工程' && signals <= 4) score = Math.round(score * 0.75);
  /* 散文语域：单一排版习惯半分 + 乘数（v2.1 组合计分） */
  if (ctx.register === '散文'){
    if (ctx.cfg.proseComboD6 && signals < 3) score = Math.round(score * 0.5);
    score = Math.round(score * ctx.cfg.proseMul.d6);
  }
  return { score: score, hits: [], evidence: '检出 ' + signals + ' 类结构信号（' + details.join('、') + '）' };
}

/* D7 表达多样性（新统计维度，特征经校准集实测筛选）：
 * MATTR 高（词汇华丽）→ AI；引号强调/破折号/问句/段首路标词密度 → AI */
function analyzeRhythm(ctx){
  var sentences = ctx.sentences, prose = ctx.prose;
  var i, j;
  if (ctx.pp.proseChars < 200) return { score: 0, hits: [], evidence: '散文不足 200 字，跳过' };
  var k = ctx.pp.proseChars / 1000;
  var subs = [];
  /* s1 MATTR（窗口 50 字，高=AI）——实测 AUC 0.87 */
  var clean = prose.replace(/[^\u4e00-\u9fffa-zA-Z]/g, '');
  var mattr = 0.6;
  if (clean.length >= 80){
    var sum = 0, wins = 0;
    var step = Math.max(20, Math.floor(clean.length / 40));
    for (i = 0; i + 50 <= clean.length; i += step){
      var seg = clean.substr(i, 50), set = {};
      for (j = 0; j < seg.length; j++) set[seg.charAt(j)] = 1;
      var uniq = 0; for (var k2 in set) uniq++;
      sum += uniq / 50; wins++;
    }
    mattr = wins ? sum / wins : 0.6;
  }
  subs.push({ w: 0.30, v: clamp((mattr - 0.70) / 0.09 * 100, 0, 100), label: 'MATTR=' + mattr.toFixed(2) });
  /* s2 引号强调密度 —— AUC 0.75 */
  var quotes = (prose.match(/[“"][^”"]{2,14}[”"]/g) || []).length + (prose.match(/「[^」]{2,14}」/g) || []).length;
  subs.push({ w: 0.20, v: clamp((quotes / k - 0.5) / 4.5 * 100, 0, 100), label: '引号强调 ' + (quotes / k).toFixed(1) + '/千字' });
  /* s3 破折号密度 —— AUC 0.73 */
  var dashes = (prose.match(/——/g) || []).length;
  subs.push({ w: 0.20, v: clamp((dashes / k - 0.3) / 1.7 * 100, 0, 100), label: '破折号 ' + (dashes / k).toFixed(1) + '/千字' });
  /* s4 问句占比 —— AUC 0.68 */
  var qs = 0;
  for (i = 0; i < sentences.length; i++){ if (/[？?]/.test(sentences[i])) qs++; }
  var qRatio = sentences.length ? qs / sentences.length : 0;
  subs.push({ w: 0.15, v: clamp((qRatio - 0.015) / 0.065 * 100, 0, 100), label: '问句占比 ' + Math.round(qRatio * 100) + '%' });
  /* s5 段首路标词占比 —— AUC 0.65 */
  var paras = ctx.proseParagraphs, leadConn = 0;
  for (i = 0; i < paras.length; i++){
    if (/^(同时|此外|因此|然而|但|而|且|并|所以|于是|接着|首先|其次|最后|另外|与此同时|值得注意的是|总的来说|事实上|实际上|具体)/.test(paras[i].trim())) leadConn++;
  }
  var leadRatio = paras.length ? leadConn / paras.length : 0;
  subs.push({ w: 0.15, v: clamp((leadRatio - 0.03) / 0.17 * 100, 0, 100), label: '段首路标词 ' + Math.round(leadRatio * 100) + '%' });
  var total = 0, wsum = 0, labels = [];
  for (i = 0; i < subs.length; i++){ total += subs[i].w * subs[i].v; wsum += subs[i].w; if (subs[i].label) labels.push(subs[i].label); }
  var sc = Math.round(total / wsum);
  if (ctx.register === '散文') sc = Math.round(sc * ctx.cfg.proseMul.d7);
  return { score: sc, hits: [], evidence: labels.join('，') };
}

/* D8 虚化限定（新统计维度）：HEDGE 模糊限定/冒号引导/「通过X实现Y」/语气词缺失 */
function analyzeSyntax(ctx){
  var prose = ctx.prose, chars = ctx.pp.proseChars;
  if (chars < 200) return { score: 0, hits: [], evidence: '散文不足 200 字，跳过' };
  var k = chars / 1000, i;
  var subs = [];
  /* s1 HEDGE 模糊限定/千字 —— AUC 0.59 */
  var hedge = (prose.match(/(一定程度上|相对而言|相对|较为|通常|一般来说|一般而言|某种程度上|或许|往往|基本上|大体|大致|一定(的)?)/g) || []).length;
  subs.push({ w: 0.30, v: clamp((hedge / k - 0.35) / 2.2 * 100, 0, 100), label: '模糊限定 ' + (hedge / k).toFixed(1) + '/千字' });
  /* s2 冒号引导句/千字 —— AUC 0.61 */
  var colons = (prose.match(/[^。：\n]{2,16}：/g) || []).length;
  subs.push({ w: 0.25, v: clamp((colons / k - 4.5) / 7.5 * 100, 0, 100), label: '冒号引导 ' + (colons / k).toFixed(1) + '/千字' });
  /* s3 「通过X，实现Y」模板 —— AUC 0.55 */
  var via = (prose.match(/通过[^，。]{2,16}，?(实现|提供|达成|确保|提升|完成|保障)/g) || []).length;
  subs.push({ w: 0.25, v: clamp((via / k - 0.08) / 0.9 * 100, 0, 100), label: '通过X实现Y ×' + via });
  /* s4 语气词缺失（弱） */
  var mood = 0;
  for (i = 0; i < MOOD_WORDS.length; i++){ if (prose.indexOf(MOOD_WORDS[i]) !== -1) mood++; }
  subs.push({ w: 0.20, v: (chars > 1000 && mood === 0) ? 65 : 0, label: mood ? '语气词 ' + mood : '无语气词' });
  var total = 0, wsum = 0, labels = [];
  for (i = 0; i < subs.length; i++){ total += subs[i].w * subs[i].v; wsum += subs[i].w; labels.push(subs[i].label); }
  return { score: Math.round(total / wsum), hits: [], evidence: labels.join('，') };
}

/* =========================================================
 * 五、反向降权（可信度加分项）
 * ========================================================= */
function analyzeCredits(ctx){
  var items = [], credits = 0, text = ctx.text;
  /* 引用域排除：引号内的口语/语气词是引语，不是作者口吻（v2.1） */
  var prose = (ENGINE_CONFIG.quoteExclusion && ctx.voiceProse) ? ctx.voiceProse : ctx.prose;
  var k = Math.max(1, ctx.pp.totalChars / 1000);
  /* 1. 精确数字/日期/版本号密度 */
  var nums = (text.match(/\d+\.\d+%|\d{4}年|\d+\.\d+\s*(元|万|亿|GB|MB|ms|秒|分钟|小时)|v\d+\.\d+/g) || []).length;
  if (nums / k >= 3){ credits += 5; items.push('精确数据密度 ' + (nums / k).toFixed(1) + '/千字'); }
  /* 2. 转折与不完美表述 */
  var imperf = (prose.match(/尽管如此|值得警惕|仍面临|尚未|有待(进一步|完善)|存在一定|不容乐观|反而|不过[^，。]{0,8}(仍然|还是)|但[^，。]{0,6}(存在|面临|不足)/g) || []).length;
  if (imperf >= 2){ credits += 4; items.push('不完美表述 ×' + imperf); }
  /* 3. 第一人称密度 */
  var wo = (prose.match(/我们|我(的|们)?/g) || []).length;
  if (wo / k >= 3){ credits += 4; items.push('第一人称密度高'); }
  /* 4. 口语词 */
  var oral = (prose.match(/咱们|挺(好|不错|多)|蛮|呗|说白了|唠|折腾|搞定|压根/g) || []).length;
  if (oral >= 2){ credits += 3; items.push('口语词 ×' + oral); }
  /* 5. 语气词（散文>800字时） */
  var mood = 0;
  for (var i = 0; i < MOOD_WORDS.length; i++){ if (prose.indexOf(MOOD_WORDS[i]) !== -1) mood++; }
  if (ctx.pp.proseChars > 800 && mood >= 2){ credits += 3; items.push('语气词自然出现'); }
  /* 6. 具体专有名词/标识符密度（英文技术词） */
  var ids = (text.match(/[A-Za-z][A-Za-z0-9_.-]{3,}/g) || []).length;
  if (ids / k >= 6){ credits += 3; items.push('具体标识符密度高'); }
  return { credits: Math.min(credits, 16), items: items };
}

/* =========================================================
 * 六、综合评分
 * ========================================================= */
var analyzers = [analyzeConnectors, analyzeOpenings, analyzeRepetition, analyzeSentenceLength,
                 analyzeAbstractWords, analyzeStructure, analyzeRhythm, analyzeSyntax];

/* 原始维度分析（供校准器使用：不加权、不映射） */
function analyzeDims(text){
  var pp = preprocess(text);
  var prose = pp.prose;
  var qSpans = ENGINE_CONFIG.quoteExclusion ? quotedSpansOf(prose) : [];
  var voice = prose;
  if (qSpans.length){
    voice = '';
    var last = 0, qi;
    for (qi = 0; qi < qSpans.length; qi++){ voice += prose.slice(last, qSpans[qi][0]) + '　'; last = qSpans[qi][1]; }
    voice += prose.slice(last);
  }
  var ctx = {
    text: text, prose: prose, pp: pp,
    sentences: splitSentences(prose),
    proseParagraphs: splitParagraphs(prose),
    register: detectRegister(text, pp),
    registry: makeRegistry(),
    cfg: ENGINE_CONFIG,
    quoteSpans: qSpans,
    voiceProse: voice
  };
  var dims = [];
  for (var i = 0; i < analyzers.length; i++){
    var r = analyzers[i](ctx);
    /* 语域豁免 */
    if (ctx.register === '工程' && i === 5){ /* D6 已内部处理 */ }
    if (ctx.register === '公文' && (i === 5 || i === 7)) r = { score: Math.round(r.score * 0.7), hits: r.hits, evidence: r.evidence };
    if (ctx.register === '对话' && i === 5) r = { score: Math.round(r.score * 0.8), hits: r.hits, evidence: r.evidence };
    dims.push(r);
  }
  var credits = analyzeCredits(ctx);
  return { dims: dims, credits: credits, register: ctx.register, pp: pp,
    sentences: ctx.sentences, proseParagraphs: ctx.proseParagraphs, hits: collectHits(dims) };
}

function collectHits(dims){
  var all = [];
  for (var i = 0; i < dims.length; i++){ var h = dims[i].hits || []; for (var j = 0; j < h.length; j++) all.push(h[j]); }
  return all;
}

/* 完整评分入口（UI 兼容） */
function runAnalysis(text){
  var analyzed = analyzeDims(text);
  var total = 0, wsum = 0;
  for (var i = 0; i < DIMS.length; i++){ total += DIMS[i].weight * clamp(analyzed.dims[i].score, 0, 100); wsum += DIMS[i].weight; }
  var rawScore = total / wsum;
  var finalScore = clamp(Math.round(applyCalib(rawScore) - analyzed.credits.credits), 0, 100);
  return {
    score: finalScore, rawScore: Math.round(rawScore), grade: gradeOf(finalScore),
    dims: analyzed.dims, hits: analyzed.hits,
    credits: analyzed.credits, register: analyzed.register,
    stats: { chars: analyzed.pp.totalChars, proseChars: analyzed.pp.proseChars,
      sentences: analyzed.sentences.length, paragraphs: analyzed.proseParagraphs.length },
    shortText: analyzed.pp.totalChars < 200
  };
}

/* =========================================================
 * 七、报告生成（v2）
 * ========================================================= */
var ADVICE_TABLE = {
  0: '替换「首先/其次/综上所述」类路标词，直接陈述因果，或干脆删掉过渡词——好文章不需要导游旗。',
  1: '重写开头结尾：用具体场景、问题或数据开场；结尾停在事实上，不要升华、不要展望、不要呼吁。',
  2: '拆掉「不是A，而是B」这类二分对照壳，让两个说法各自独立成句；连续段落在长度和结构上刻意错开。',
  3: '长短句交错：把几个整齐的长句砍成短句，或者把短句合并成有层次的长句，恢复自然的节奏波动。',
  4: '删掉抽象大词，换成具体动作、数字和例子。「提升效率」不如「审批时间从3天缩到2小时」。',
  5: '减少分点罗列和加粗小标题，把并列的内容改写成有逻辑递进的段落；模板化的排版格式会被机器一眼认出。',
  6: '打破节奏均一：加入一个反问、一句插叙、一处不规则的短句，让文字出现「人味」的波动。',
  7: '减少连词与顿号罗列，多用动词推动句子；每段留一个带语气或立场的口语化表达。'
};
function buildConclusion(res){
  var g = res.grade;
  if (res.score <= 40) return g.desc;
  var ranked = res.dims.map(function(r, i){ return { i: i, w: DIMS[i].weight * r.score }; })
                       .sort(function(a, b){ return b.w - a.w; });
  var names = ranked.slice(0, 2).map(function(x){ return DIMS[x.i].name + '（' + Math.round(res.dims[x.i].score) + '分）'; });
  return '最突出的问题：' + names.join(' 与 ') + '。' + g.desc;
}
function buildAdvices(res){
  var ranked = res.dims.map(function(r, i){ return { i: i, w: DIMS[i].weight * r.score }; })
                       .sort(function(a, b){ return b.w - a.w; });
  var advices = [];
  for (var i = 0; i < ranked.length && advices.length < 4; i++){
    if (res.dims[ranked[i].i].score >= 41){
      advices.push({
        dim: DIMS[ranked[i].i],
        score: Math.round(res.dims[ranked[i].i].score),
        dir: ADVICE_TABLE[ranked[i].i]
      });
    }
  }
  return advices;
}
function buildReportText(res){
  var lines = [];
  lines.push('【AI 味检测报告】');
  lines.push('检测时间：' + new Date().toLocaleString('zh-CN', { hour12: false }));
  lines.push('');
  lines.push('AI 味指数：' + res.score + ' / 100（' + res.grade.name + '）');
  lines.push('语域判定：' + res.register + (res.shortText ? '（正文过短，结果仅供参考）' : ''));
  lines.push('检测结论：' + buildConclusion(res));
  if (res.credits.items.length){
    lines.push('可信度加分：' + res.credits.items.join('；') + '（已抵扣 ' + res.credits.credits + ' 分）');
  }
  lines.push('');
  lines.push('文本统计：' + res.stats.chars + ' 字（散文 ' + res.stats.proseChars + ' 字），' +
    res.stats.sentences + ' 句，' + res.stats.paragraphs + ' 段');
  lines.push('');
  lines.push('■ 八维度评分');
  for (var i = 0; i < DIMS.length; i++){
    lines.push('  ' + DIMS[i].name + '（权重 ' + DIMS[i].weight + '）—— ' + res.dims[i].score + ' 分'
      + (res.dims[i].evidence ? '，' + res.dims[i].evidence : ''));
  }
  lines.push('');
  lines.push('■ 可疑表达定位（前 10 条）');
  var hits = res.hits.slice(0, 10);
  if (!hits.length){ lines.push('  （无词典类命中）'); }
  for (i = 0; i < hits.length; i++){
    lines.push('  ' + (i + 1) + '. 「' + (hits[i].quote || hits[i].word) + '」—— ' + hits[i].reason);
  }
  lines.push('');
  lines.push('■ 降低 AI 味建议');
  var advices = buildAdvices(res);
  for (i = 0; i < advices.length; i++) lines.push('  ' + (i + 1) + '. ' + advices[i].dir);
  lines.push('');
  lines.push('免责声明：本工具通过预设文本规则分析语言风格，仅供参考。AI 味指数不代表文本由 AI 生成的概率，不能作为判断文章作者身份的依据。');
  lines.push('（由 AI 味检测器 v2 生成 · 本地运行 · 不上传文本）');
  return lines.join('\n');
}

/* 校准基准样例 */
var SAMPLES = {
  human: '楼下煎饼摊换了新师傅。\n我常买的那家煎饼摊，上个月悄悄换了人。以前的老王头总是六点半出摊，铁板擦得发亮，鸡蛋磕下去"滋啦"一声脆响。新来的小伙子六点五十才到，围裙上还沾着昨天的油点。\n"加几个蛋？"他问。我说跟以前一样，一个。他愣了一下，大概没人这么点过。老王头的煎饼是薄脆加倍、酱多葱花少，五块五。小伙子的煎饼六块，薄脆只给一份，但酱里多了芝麻，香得很。\n说不上哪家更好吃。就是有一天加班到九点，路过摊子，小伙子居然还开着，铁板边上温着一排没卖完的火腿肠。他认出我，多打了个蛋，摆摆手，没要钱。\n城市里的小生意，就这样。你方唱罢我登场，煎饼的味道差不了太多，差的是那点人味儿。',
  ai: '在当今快速发展的时代，人工智能正在深刻改变我们的生活方式，教育领域的变革尤为显著。随着技术的不断发展，传统的教学模式正在被重新定义，新的可能性也在不断涌现。\n首先，人工智能为个性化学习提供了强有力的支撑，让因材施教、有教无类、寓教于乐成为可能。其次，教学效率得到了全面提升，智能批改与学情分析为一线教师全面赋能。与此同时，教师可以从繁重的重复性工作中解放出来，投入更多精力进行教学设计与创新。\n值得注意的是，个性化学习并不意味着教师的缺席，而是帮助教师更好地了解每一位学生。最后，教育公平的推进也具有重要的意义，技术让优质资源得以更加广泛地触达。一方面，城乡教育差距有望进一步缩小，另一方面，新的数字鸿沟也可能随之出现。总的来说，教育公平的实现依然任重道远，需要各方持续投入。\n综上所述，人工智能与教育的深度融合，不仅体现了技术进步的核心价值，更是开启了教育多元化的新篇章。未来，我们有理由相信，这场系统性变革将为教育行业带来更加深远的影响，让我们拭目以待。',
  eng: '## 部署方案\n\n本模块提供两种部署形态，确保在不同环境下均可稳定运行。\n\n### 容器化部署（推荐）\n\n容器化部署具备开箱即用、一键升级、自动恢复三大优势，推荐在生产环境中采用。该方案基于 Docker 构建镜像，内置健康检查与自动迁移逻辑，有效降低了部署门槛。\n\n**核心要点**：\n\n- **环境隔离**：通过命名空间实现资源隔离，确保服务间互不干扰\n- **数据持久化**：通过数据卷挂载保障数据安全，避免因容器重启导致数据丢失\n- **优雅停机**：收到终止信号后逐步释放连接，确保正在处理的请求正常完成\n\n### 传统部署\n\n适用于无法使用容器的场景，需手动完成依赖安装与配置。整体流程相对简单，但维护成本相对较高，不建议在生产环境大规模使用。\n\n总的来说，两种形态各有侧重，团队可根据实际情况灵活选择。后续将持续优化部署体验，为多环境适配打下坚实基础。'
};

/* Node 导出 */
if (typeof module !== 'undefined' && module.exports){
  module.exports = { runAnalysis: runAnalysis, analyzeDims: analyzeDims, buildReportText: buildReportText,
    buildConclusion: buildConclusion, DIMS: DIMS, GRADES: GRADES, gradeOf: gradeOf, SAMPLES: SAMPLES,
    setCalib: function(knots){ CALIB_KNOTS = knots; },
    setConfig: function(cfg){ for (var k in cfg) ENGINE_CONFIG[k] = cfg[k]; },
    getConfig: function(){ return ENGINE_CONFIG; } };
}
