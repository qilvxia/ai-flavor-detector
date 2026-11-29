#!/usr/bin/env python3
# 视觉主题注入器（定稿版）：把皮肤 CSS + 分享图 v2 JS 拼进 index.html
# 用法: python patch.py <target.html> <A|B|C>
# 定稿说明（2026-11-29，用户选定 B）：
#   1. 字体串不再整串包双引号——此前 ctx.font 赋值非法被浏览器静默忽略导致字号全面串位
#   2. B 方向印章移除（小篆无系统字库，用户预设备选：去掉）
#   3. 分享图与页脚均不含生成时间（用户要求）
#   4. 分享图几何重排：三栏单行维度行、分数列独立、底部区块全部收进双线框内
#   5. 不再注入「载入自动检测」演示行为；页脚改写原 <footer> 而非新增
import sys, io, os

SKINS = {
# ── 方向 A · Swiss 极致黑白工具风（白底黑字，检测等级色只出现在数据里）──
'A': """
/* ── 方向 A · Swiss 极致黑白（覆盖层）── */
:root{
  --primary:#0a0a0a; --primary-2:#333333; --primary-deep:#0a0a0a;
  --bg:#ffffff; --card:#ffffff; --ink:#0a0a0a; --ink-2:#5c5c5c; --ink-3:#8a8a8a;
  --line:#e6e6e6; --radius:0px; --shadow:none;
  --grad:linear-gradient(135deg,#0a0a0a,#3a3a3a);
}
body{font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:-.01em}
.brand .logo{border-radius:0;background:#0a0a0a;box-shadow:none}
.btn-primary{border-radius:0;box-shadow:none;background:#0a0a0a}
.btn-primary:hover{background:#2b2b2b}
.btn-ghost{border-radius:0}
.chip{border-radius:0;border:1px solid var(--line);background:#fff}
.chip:hover{border-color:#0a0a0a}
.card{border:1px solid var(--line);border-radius:0;box-shadow:none;background:#fff}
.hero h1{color:var(--ink);background:none;-webkit-background-clip:initial;-webkit-text-fill-color:currentColor;letter-spacing:-.02em}
.topbar{background:rgba(255,255,255,.92);border-bottom:1px solid #0a0a0a}
.brand .ver{background:#0a0a0a;color:#fff;border-radius:0}
.nav-link:hover{color:#0a0a0a;background:#f2f2f2}
.stat-chips .chip{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
footer.site-footer{border-top:1px solid var(--line);padding:26px 0 34px;text-align:center;font-size:13px;color:var(--ink-3)}
footer.site-footer b{color:var(--ink);font-weight:700}
#share-preview{border:1px solid var(--line);border-radius:0}
""",

# ── 方向 B · 宋刻本纸墨 × 朱砂批注（宣纸米白 + 墨色宋体 + 朱砂强调，定稿）──
'B': """
/* ── 方向 B · 宋刻本纸墨（覆盖层，定稿）── */
:root{
  --primary:#b02e24; --primary-2:#8f251d; --primary-deep:#8f251d;
  --bg:#f5f2e9; --card:#fbf9f2; --ink:#26241f; --ink-2:#5c584c; --ink-3:#8b867a;
  --line:#ddd6c4; --radius:2px; --shadow:none;
  --grad:linear-gradient(135deg,#b02e24,#8f251d);
}
body{
  font-family:"Noto Serif SC","Source Han Serif SC","Songti SC",SimSun,serif;
  line-height:1.9;
}
.brand .logo{background:#b02e24;border-radius:2px;box-shadow:none;font-family:"Songti SC",SimSun,serif}
.brand{font-weight:700}
.btn-primary{background:#b02e24;border-radius:2px;box-shadow:none;letter-spacing:.2em}
.btn-primary:hover{background:#8f251d}
.btn-ghost{border-radius:2px;letter-spacing:.1em}
.chip{border-radius:2px;border:1px solid var(--line);background:transparent}
.chip:hover{border-color:#b02e24;color:#b02e24}
textarea#input-text{background:#fbf9f2;color:var(--ink);border-color:var(--line)}
textarea#input-text:focus{border-color:#b02e24}
.card{border:1px solid var(--line);border-radius:2px;box-shadow:none;background:var(--card)}
.card::before{content:"";display:block;height:0;border-top:3px double var(--line);margin:-1px -1px 18px}
.hero h1{
  color:var(--ink);background:none;-webkit-background-clip:initial;-webkit-text-fill-color:currentColor;
  font-family:"Noto Serif SC","Songti SC",SimSun,serif;font-weight:900;letter-spacing:.14em;
}
.topbar{background:rgba(245,242,233,.92);border-bottom:1px solid var(--line)}
.brand .ver{background:transparent;color:#b02e24;border:1px solid #b02e24;border-radius:2px}
.nav-link:hover{color:#b02e24;background:rgba(176,46,36,.06)}
footer.site-footer{
  border-top:3px double var(--line);padding:26px 0 34px;text-align:center;
  font-size:13px;color:var(--ink-2);letter-spacing:.08em;
}
/* 结果卡：分享图预览独占一行，不再挤压评分文字列 */
.score-card{flex-wrap:wrap}
.score-right{flex:1;min-width:220px}
/* 残留冷蓝底 → 暖纸色 */
.stat-chips span{background:#efece0}
.hit-tip{background:#f1ede0}
.badge-note{background:#efece0}
/* design_lint 红灯修复：空态可读性 + 免责框字号 */
.btn-primary:disabled{opacity:1;background:#d9cdb9;color:#574f43;box-shadow:none}
.samples-label{color:var(--ink-2)}
.char-count{color:var(--ink-2)}
.disclaimer-box{font-size:14px}
/* 雷达图：紫系硬编码 → 纸墨朱砂（CSS 覆盖 SVG 展示属性，核心代码零改动） */
#radar-svg polygon[fill="#f3f4fd"]{fill:#eee9dc}
#radar-svg polygon[stroke="#e2e4f3"]{stroke:#ddd6c2}
#radar-svg line[stroke="#e2e4f3"]{stroke:#ddd6c2}
#radar-svg text[fill="#5a6478"]{fill:#5c584c}
#radar-svg polygon[fill="rgba(99,102,241,.25)"]{fill:rgba(176,46,36,.20)}
#radar-svg polygon[stroke="#6366f1"]{stroke:#b02e24}
footer.site-footer b{color:#b02e24;font-weight:700}
#share-preview{border:1px solid var(--line);border-radius:2px}
/* 署名竖排侧签（桌面端显示） */
.side-mark{
  position:fixed;right:14px;top:120px;writing-mode:vertical-rl;
  font-size:12px;letter-spacing:.5em;color:var(--ink-2);z-index:40;
  border-left:1px solid var(--line);padding-left:8px;
}
@media (max-width:900px){.side-mark{display:none}}
""",

# ── 方向 C · Linear 式暗色 Bento（深底 + 单荧光 accent + 网格结果卡）──
'C': """
/* ── 方向 C · 暗色 Bento（覆盖层）── */
:root{
  --primary:#5eead4; --primary-2:#2dd4bf; --primary-deep:#5eead4;
  --bg:#0e1013; --card:#15181d; --ink:#e9ebf0; --ink-2:#9aa1ad; --ink-3:#6b7280;
  --line:#23272e; --radius:12px; --shadow:0 10px 30px rgba(0,0,0,.45);
  --grad:linear-gradient(135deg,#2dd4bf,#5eead4);
}
body{font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:#0e1013}
.topbar{background:rgba(14,16,19,.82);border-bottom:1px solid var(--line)}
.brand .logo{background:var(--grad);color:#0e1013;box-shadow:0 4px 14px rgba(94,234,212,.25)}
.brand{color:#e9ebf0}
.brand .ver{background:rgba(94,234,212,.12);color:#5eead4;border-radius:99px}
.nav-link{color:#9aa1ad}
.nav-link:hover{color:#5eead4;background:rgba(94,234,212,.08)}
.btn-primary{background:var(--grad);color:#0e1013;box-shadow:0 4px 16px rgba(94,234,212,.25)}
.btn-ghost{color:#c8cdd5;border:1px solid var(--line);background:transparent}
.chip{background:#1a1e24;color:#c8cdd5;border:1px solid #2a2f37}
.chip:hover{border-color:#5eead4;color:#5eead4}
.card{background:#15181d;border:1px solid var(--line);box-shadow:var(--shadow)}
textarea#input-text{background:#101317;color:#e9ebf0;border-color:var(--line)}
textarea#input-text:focus{border-color:#5eead4;box-shadow:0 0 0 4px rgba(94,234,212,.12)}
textarea#input-text::placeholder{color:#5b6270}
.dim-card{background:#15181d;border-color:var(--line)}
.dim-card .dim-name{color:#e9ebf0}
.dim-card p{color:#9aa1ad}
.hit-item{background:#15181d;border-color:var(--line)}
.hit-quote{color:#e9ebf0}
.hit-tip{background:#1a1e24}
.hit-tip b{color:#5eead4}
.hit-reason{color:#9aa1ad}
.about{background:#15181d;border:1px solid var(--line)}
.about p, .about li{color:#c8cdd5}
.badge-note{background:rgba(94,234,212,.08)}
#advice-list li{background:#15181d}
.advice-dir{color:#9aa1ad}
.advice-example{background:#1a1e24;color:#c8cdd5}
.score-card, .score-card p{color:#e9ebf0}
.dim-note{color:#9aa1ad}
.hero h1{color:#e9ebf0;background:none;-webkit-background-clip:initial;-webkit-text-fill-color:currentColor}
.hero .subtitle{color:#9aa1ad}
.badges span{background:#1a1e24;color:#9aa1ad;border:1px solid #2a2f37}
footer.site-footer{border-top:1px solid var(--line);padding:26px 0 34px;text-align:center;font-size:13px;color:#6b7280}
footer.site-footer b{color:#c8cdd5;font-weight:600}
#share-preview{border:1px solid var(--line);border-radius:12px}
textarea::placeholder{color:#5b6270}
""",
}

# 分享图 v2（共享骨架 + 每方向主题参数），覆盖原 exportImage 并挂分享图预览
JS = """
(function(){
  /* 分享图 v2：几何全部落进双线框内，无生成时间；预览与导出同一绘制 */
  var THEMES = __THEMES__;
  var T = __THEME__;
  ['accent','barColor','deco'].forEach(function(k){
    if (typeof T[k] === 'string') T[k] = (0, eval)('(' + T[k] + ')');
  });

  /* 维度色 → 纸墨八色（运行时改写 DIMS 对象，核心文本零改动；无紫系）
     D1 灰蓝 / D2 驼金 / D3 橄榄 / D4 青碧 / D5 胭脂 / D6 松绿 / D7 藏青 / D8 赭棕 */
  var PAPER_DIMS = ['#6b7fa3','#9a7439','#708640','#2f5d55','#9d2933','#4c6b50','#34557a','#8a4a2b'];
  if (window.DIMS && DIMS.length === PAPER_DIMS.length){
    DIMS.forEach(function(d, i){ d.color = PAPER_DIMS[i]; });
  }

  function drawShare(res, ctx, W, H){
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = T.bg; ctx.fillRect(0,0,W,H);
    if (T.deco) T.deco(ctx, W, H, res);

    /* 顶部：品牌行（左）+ 署名（右），无生成时间 */
    ctx.fillStyle = T.ink; ctx.font = T.brandFont;
    ctx.fillText('AI 味检测器', 48, 88);
    ctx.fillStyle = T.sub; ctx.font = T.monoFont;
    ctx.fillText('ai-flavor-detector · v2.1', 48, 116);
    ctx.textAlign = 'right';
    ctx.fillStyle = T.accentStatic; ctx.font = T.brandFontSmall;
    ctx.fillText('AI技术漫学', W-48, 88);

    /* 分隔线 */
    ctx.strokeStyle = T.line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(48,144); ctx.lineTo(W-48,144); ctx.stroke();

    /* 分数环（环内文案短行，确保落在内径弦宽内） */
    var cx = W/2, cy = 330, r = 120;
    ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.strokeStyle = T.ringTrack;
    ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle = T.accent(res);
    if (T.glow){ ctx.shadowColor = T.glow; ctx.shadowBlur = 24; }
    ctx.beginPath(); ctx.arc(cx,cy,r,-Math.PI/2,-Math.PI/2 + res.score/100*Math.PI*2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = T.ink; ctx.textAlign = 'center';
    ctx.font = T.scoreFont;
    ctx.fillText(String(res.score), cx, cy+28);
    ctx.fillStyle = T.sub; ctx.font = T.smallFont;
    ctx.fillText('AI 味指数', cx, cy+62);

    /* 等级 + 结论（测量换行，两行封顶） */
    ctx.fillStyle = T.accent(res); ctx.font = T.gradeFont;
    ctx.fillText(res.grade.name, W/2, 516);
    var concl = (window.buildConclusion ? buildConclusion(res) : res.grade.desc);
    ctx.fillStyle = T.ink; ctx.font = T.bodyFont;
    var words = concl.split(''), line = '', lines = [];
    for (var i=0;i<words.length;i++){
      if (ctx.measureText(line + words[i]).width > 610){ lines.push(line); line = words[i]; }
      else line += words[i];
    }
    lines.push(line); lines = lines.slice(0,2);
    lines.forEach(function(ln, idx){ ctx.fillText(ln, W/2, 568 + idx*34); });

    /* 八维度条：名称 | 条 | 分数 三栏单行（版心 48..W-48；名称列至 270，条 292..596，分数右缘 680） */
    var top = 664, bh = 58, gap = 12;
    var barX = 292, barW = 304, scoreX = 680;
    for (var i=0;i<8;i++){
      var dm = DIMS[i], y = top + i*(bh+gap);
      ctx.fillStyle = T.barBg; ctx.strokeStyle = T.line; ctx.lineWidth = 1;
      roundRect(ctx, 48, y, W-96, bh, T.radius); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left'; ctx.fillStyle = T.ink;
      ctx.font = T.dimFont;
      ctx.fillText(dm.name, 70, y+36);
      ctx.fillStyle = T.barTrack;
      roundRect(ctx, barX, y+bh/2-4, barW, 8, 4); ctx.fill();
      ctx.fillStyle = T.barColor(i, res);
      roundRect(ctx, barX, y+bh/2-4, Math.max(6, barW*res.dims[i].score/100), 8, 4); ctx.fill();
      ctx.textAlign = 'right'; ctx.fillStyle = T.ink;
      ctx.font = T.scoreSmallFont;
      ctx.fillText(String(res.dims[i].score), scoreX, y+36);
      ctx.textAlign = 'center';
    }

    /* 统计 + 版权块（基线全部 <= 1388，双线框内框底 1444，不再越界） */
    ctx.fillStyle = T.sub; ctx.font = T.bodyFont;
    ctx.fillText('约 ' + res.stats.chars + ' 字 · ' + res.stats.sentences + ' 句 · ' + res.stats.paragraphs + ' 段', W/2, 1280);
    ctx.strokeStyle = T.line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(48,1312); ctx.lineTo(W-48,1312); ctx.stroke();
    ctx.fillStyle = T.ink; ctx.font = T.copyrightFont;
    ctx.fillText('© 2026 AI技术漫学 · AI 味检测器', W/2, 1352);
    ctx.fillStyle = T.sub; ctx.font = T.smallFont;
    ctx.fillText('纯本地运行 · 不上传文本 · AI 味指数仅供参考，不代表 AI 生成概率', W/2, 1384);
  }

  /* 分享图预览：检测完成后把分享图画进结果卡（独占一行，flex-basis:100%，不挤压评分列） */
  var origRender = window.renderResult;
  window.renderResult = function(res){
    if (origRender) origRender(res);
    var host = document.querySelector('.score-card');
    if (!host) return;
    var blk = document.getElementById('share-block');
    if (!blk){
      blk = document.createElement('div');
      blk.id = 'share-block';
      blk.style.cssText = 'flex:1 1 100%;text-align:center;';
      host.appendChild(blk);
    }
    var pv = document.getElementById('share-preview');
    if (!pv){
      pv = document.createElement('canvas');
      pv.id = 'share-preview';
      pv.style.cssText = 'width:100%;max-width:330px;display:block;margin:20px auto 0;';
      blk.appendChild(pv);
      var cap = document.createElement('div');
      cap.style.cssText = 'text-align:center;font-size:12px;opacity:.6;margin-top:6px';
      cap.textContent = '分享图预览 · 点「导出分享图片」下载原图';
      blk.appendChild(cap);
    }
    var W = 750, H = 1470;
    pv.width = W; pv.height = H;
    var ctx = pv.getContext('2d');
    drawShare(res, ctx, W, H);
  };

  /* 导出：下载原图（同一绘制） */
  window.exportImage = function(res){
    var W = 750, H = 1470, S = 2;
    var cv = document.createElement('canvas');
    cv.width = W*S; cv.height = H*S;
    var ctx = cv.getContext('2d');
    ctx.scale(S, S);
    drawShare(res, ctx, W, H);
    var a = document.createElement('a');
    a.href = cv.toDataURL('image/png');
    a.download = 'AI味检测报告-' + res.score + '分.png';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  };

  /* 页脚版权（改写原 <footer>，无生成时间） */
  var f = document.querySelector('body > footer');
  if (!f){ f = document.createElement('footer'); document.body.appendChild(f); }
  f.className = 'site-footer';
  f.innerHTML = '© 2026 <b>AI技术漫学</b> · AI 味检测器 v2.1 · 纯本地运行，文本不上传';

  /* 方向署名（竖排侧签） */
  if (T.sideMark) {
    var sm = document.createElement('div');
    sm.className = 'side-mark';
    sm.textContent = T.sideMark;
    document.body.appendChild(sm);
  }
})();
"""

THEMES = {
'A': {
  'bg': '#ffffff', 'ink': '#0a0a0a', 'sub': '#6f6f6f', 'line': '#e6e6e6',
  'ringTrack': '#efefef', 'barBg': '#f7f7f7', 'barTrack': '#e8e8e8',
  'accentStatic': '#0a0a0a',
  'accent': "function(res){ return '#0a0a0a'; }",
  'barColor': "function(i, res){ return '#0a0a0a'; }",
  'brandFont': "800 34px Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif",
  'brandFontSmall': "700 18px Inter,-apple-system,sans-serif",
  'monoFont': "500 14px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace",
  'scoreFont': "800 88px Inter,-apple-system,sans-serif",
  'scoreSmallFont': "800 22px ui-monospace,Menlo,Consolas,monospace",
  'gradeFont': "800 40px Inter,-apple-system,'PingFang SC',sans-serif",
  'bodyFont': "400 21px Inter,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif",
  'dimFont': "600 19px Inter,-apple-system,'PingFang SC',sans-serif",
  'smallFont': "400 14px Inter,-apple-system,'PingFang SC',sans-serif",
  'copyrightFont': "700 18px Inter,-apple-system,'PingFang SC',sans-serif",
  'glow': None, 'deco': """function(ctx,W,H,res){
    /* Swiss：顶部细网格刻度，呼应「测量」 */
    ctx.strokeStyle = '#ececec'; ctx.lineWidth = 1;
    for (var x = 48; x <= W-48; x += 46){ ctx.beginPath(); ctx.moveTo(x, 132); ctx.lineTo(x, 138); ctx.stroke(); }
  }""",
  'radius': 0, 'sideMark': None,
},
'B': {
  'bg': '#f5f2e9', 'ink': '#26241f', 'sub': '#6e6a5e', 'line': '#d8d2c2',
  'ringTrack': '#e6e1d3', 'barBg': '#efece0', 'barTrack': '#e2ddcc',
  'accentStatic': '#b02e24',
  'accent': "function(res){ return '#b02e24'; }",
  'barColor': "function(i, res){ return '#b02e24'; }",
  'brandFont': "900 36px 'Noto Serif SC','Songti SC',SimSun,serif",
  'brandFontSmall': "700 18px 'Noto Serif SC','Songti SC',SimSun,serif",
  'monoFont': "400 14px ui-monospace,Menlo,Consolas,monospace",
  'scoreFont': "900 88px 'Noto Serif SC','Songti SC',Georgia,serif",
  'scoreSmallFont': "700 22px ui-monospace,Menlo,Consolas,monospace",
  'gradeFont': "900 40px 'Noto Serif SC','Songti SC',SimSun,serif",
  'bodyFont': "400 21px 'Noto Serif SC','Songti SC',SimSun,serif",
  'dimFont': "600 19px 'Noto Serif SC','Songti SC',SimSun,serif",
  'smallFont': "400 14px 'Noto Serif SC','Songti SC',SimSun,serif",
  'copyrightFont': "700 18px 'Noto Serif SC','Songti SC',SimSun,serif",
  'glow': None,
  'deco': """function(ctx,W,H,res){
    /* 宋刻本：外双线框（定稿：无印章） */
    ctx.strokeStyle = '#26241f'; ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, W-36, H-36);
    ctx.lineWidth = 0.6; ctx.strokeRect(26, 26, W-52, H-52);
  }""",
  'radius': 2, 'sideMark': 'AI技術漫學 · 監測文風',
},
'C': {
  'bg': '#0e1013', 'ink': '#e9ebf0', 'sub': '#9aa1ad', 'line': '#23272e',
  'ringTrack': '#1d2127', 'barBg': '#161a1f', 'barTrack': '#22262d',
  'accentStatic': '#5eead4',
  'accent': "function(res){ return '#5eead4'; }",
  'barColor': "function(i, res){ return '#5eead4'; }",
  'brandFont': "800 34px Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif",
  'brandFontSmall': "700 18px Inter,-apple-system,sans-serif",
  'monoFont': "500 14px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace",
  'scoreFont': "800 88px Inter,-apple-system,sans-serif",
  'scoreSmallFont': "800 22px ui-monospace,Menlo,Consolas,monospace",
  'gradeFont': "800 40px Inter,-apple-system,'PingFang SC',sans-serif",
  'bodyFont': "400 21px Inter,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif",
  'dimFont': "600 19px Inter,-apple-system,'PingFang SC',sans-serif",
  'smallFont': "400 14px Inter,-apple-system,'PingFang SC',sans-serif",
  'copyrightFont': "700 18px Inter,-apple-system,'PingFang SC',sans-serif",
  'glow': 'rgba(94,234,212,.55)',
  'deco': """function(ctx,W,H,res){
    /* Linear：分数环后一抹柔光 */
    var g = ctx.createRadialGradient(W/2, 316, 20, W/2, 316, 260);
    g.addColorStop(0, 'rgba(94,234,212,.10)'); g.addColorStop(1, 'rgba(94,234,212,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 60, W, 520);
  }""",
  'radius': 10, 'sideMark': None,
},
}

def splice(target, key):
    import json, re
    src = io.open(target, encoding='utf-8').read()
    # 幂等：先剥离旧注入块，再注入（打磨迭代时反复重注入安全）
    src = re.sub(r'<style id="theme-skin">.*?</style>\n?', '', src, flags=re.S)
    src = re.sub(r'<script id="theme-patch">.*?</script>\n?', '', src, flags=re.S)
    skin = SKINS[key]
    js = JS.replace('__THEMES__', json.dumps(THEMES[key])).replace('__KEY__', key)
    js = js.replace('__THEME__', json.dumps(THEMES[key]))
    assert '</head>' in src and '</body>' in src, 'marker missing'
    src = src.replace('</head>',
        '<style id="theme-skin">/* 视觉主题覆盖层：宋刻本（B）定稿 2026-11-29 */\n' + skin + '</style>\n</head>', 1)
    src = src.replace('</body>',
        '<script id="theme-patch">/* 分享图 v2 + 版权页脚（B 定稿；引擎核心未改动） */\n' + js + '</script>\n</body>', 1)
    io.open(target, 'w', encoding='utf-8').write(src)
    print('OK', target, '->', key, '(%d bytes)' % os.path.getsize(target))

if __name__ == '__main__':
    splice(sys.argv[1], sys.argv[2])
