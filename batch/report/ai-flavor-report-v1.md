# AI 味检测报告 —— E:\ 与 D:\项目资料 文档批量评分

- 生成时间：2026/11/12 01:32:13
- 评分工具：AI 味检测器 v1.0（`index.html` 评分核心无损提取为命令行批量脚本，算法与网页版逐字一致）
- 扫描范围：E:\、D:\项目资料（仅 .docx / .md / .txt，其余格式按约定跳过）
- 评分口径：每篇取前 20000 字（与网页版单次输入上限一致）；超长者已在明细中标注「截断」

> 免责声明：本工具通过预设文本规则分析语言风格，仅供参考。AI 味指数不代表文本由 AI 生成的概率，不能作为判断文章作者身份的依据。

## 一、总览

| 指标 | 数量 |
|---|---:|
| 发现文档总数 | 2972 |
| 成功打分 | 2940 |
| 其中：人工文档 | 739 |
| 其中：程序生成类（安装盘/依赖元数据/日志/构建产物等） | 1866 |
| 其中：数据/词表类（词库导出、ID 清单、数据表等） | 335 |
| 无法读取 | 32 |

| 位置 | 文档数 | 成功 | 人工文档平均分 | 程序生成类平均分 | 数据/词表类平均分 |
|---|---:|---:|---:|---:|---:|
| E盘 | 2692 | 2670 | 13.9 | 10.7 | 17.7 |
| D盘 | 280 | 270 | 8.4 | 11.4 | 16.5 |

## 二、AI 味等级分布

| 等级 | 分数区间 | 人工文档 | 占比 | 程序生成类 | 数据/词表类 |
|---|---|---:|---:|---:|---:|
| **自然表达** | 0–20 | 578 | 78% | 2451 | 212 |
| **轻微 AI 味** | 21–40 | 161 | 22% | 489 | 123 |
| **中度 AI 味** | 41–60 | 0 | 0% | 0 | 0 |
| **浓厚 AI 味** | 61–80 | 0 | 0% | 0 | 0 |
| **重度 AI 味** | 81–100 | 0 | 0% | 0 | 0 |

## 三、人工文档 · AI 味排行 Top 50

按总分降序（仅人工文档；分数相同按字符数多者在前）。

| # | 总分 | 等级 | 文档 | 字符数 | 突出维度 | 典型命中 |
|---:|---:|---|---|---:|---|---|
| 1 | **38** | 轻微 AI 味 | plan-sess_f6b47584-8fd7-4c64-bd2b-c019849ce974.md | 4651 | 结构倾向:100 / 句式重复:96 | 总而言之、综上所述、值得注意的是 |
| 2 | **33** | 轻微 AI 味 | 开发文档.md | 13359 | 结构倾向:80 / 句式重复:100 | us、PO、el |
| 3 | **33** | 轻微 AI 味 | AGENTS.md | 7931 | 结构倾向:80 / 句式重复:100 | 因此、co、np |
| 4 | **32** | 轻微 AI 味 | PROGRESS.md | 15245 | 结构倾向:80 / 句式重复:96 | 最后、因此、np |
| 5 | **31** | 轻微 AI 味 | 03-开发计划.md | 9146 | 句式重复:100 / 结构倾向:60 | 最后、最后、最后 |
| 6 | **30** | 轻微 AI 味 | TestDatas.md | 1807 | 长度规律:100 / 句式重复:72 | in、insertintode、insertintode |
| 7 | **29** | 轻微 AI 味 | 2.酒钢集团炼轧厂工艺装备提升及产品结构调整项目4200mm宽厚板工程-三空压站改造土建、机电设备安装施工技术规格书（2024.11.6终稿）.docx | 19378（截断） | 句式重复:100 / 结构倾向:60 | 因此、拆除、配电 |
| 8 | **29** | 轻微 AI 味 | AI生图操作手册.md | 17477（截断） | 句式重复:100 / 结构倾向:60 | 最后、最后、没有青铜金边，只有 |
| 9 | **29** | 轻微 AI 味 | 开发文档.md | 15350 | 句式重复:100 / 结构倾向:60 | co、老站、E: |
| 10 | **29** | 轻微 AI 味 | 部署运维手册.md | 15200 | 句式重复:100 / 结构倾向:60 | np、pr、DB |
| 11 | **29** | 轻微 AI 味 | 01-产品设计.md | 12239 | 句式重复:100 / 结构倾向:60 | 因此、不是功能完整，而是、五级 |
| 12 | **29** | 轻微 AI 味 | 技术架构与开发任务拆解.md | 11541 | 句式重复:100 / 结构倾向:60 | 不是"支持多少型号"，而、不是UI也不是数据库，而、Co |
| 13 | **29** | 轻微 AI 味 | b6c20.txt | 10944 | 句式重复:100 / 结构倾向:60 | 首先、首先、最后 |
| 14 | **29** | 轻微 AI 味 | b7c35.txt | 9249 | 句式重复:100 / 结构倾向:60 | 首先、最后、最后 |
| 15 | **29** | 轻微 AI 味 | README.md | 6355 | 句式重复:100 / 结构倾向:60 | np、np、do |
| 16 | **29** | 轻微 AI 味 | README.md | 4698 | 句式重复:100 / 结构倾向:60 | np、da、Ph |
| 17 | **28** | 轻微 AI 味 | AGENT.md | 18460（截断） | 句式重复:96 / 结构倾向:60 | do、F-、#AGENT.md—AI |
| 18 | **28** | 轻微 AI 味 | AGENTS.md | 18160（截断） | 句式重复:96 / 结构倾向:60 | v2、v2、#AGENTS.md—t |
| 19 | **28** | 轻微 AI 味 | domain-validation.md | 18142（截断） | 长度规律:85 / 结构倾向:40 | #DomainValid、#DomainValid、-[CFpackedfi |
| 20 | **28** | 轻微 AI 味 | 回归测试清单.md | 17738（截断） | 句式重复:96 / 结构倾向:60 | x]、x]、#回归测试清单（逐条手工 |
| 21 | **28** | 轻微 AI 味 | TDD.md | 17221（截断） | 句式重复:96 / 结构倾向:60 | of、ad、#tab-recorde |
| 22 | **28** | 轻微 AI 味 | TDD.md | 17199（截断） | 句式重复:96 / 结构倾向:60 | of、ad、#tab-recorde |
| 23 | **28** | 轻微 AI 味 | phase-plan.md | 9541 | 句式重复:96 / 结构倾向:60 | Q1、De、#阶段计划与决策记录 |
| 24 | **28** | 轻微 AI 味 | b2c8.txt | 9234 | 句式重复:96 / 结构倾向:60 | 最后、实际上、因此 |
| 25 | **28** | 轻微 AI 味 | 代码审计报告 2026-09-07.md | 3179 | 句式重复:100 / 结构倾向:60 | C-、H-、C- |
| 26 | **27** | 轻微 AI 味 | UI替换指南.md | 17024（截断） | 句式重复:100 / 结构倾向:60 | bt、av、ca |
| 27 | **27** | 轻微 AI 味 | b5c5.txt | 11206 | 句式重复:96 / 结构倾向:60 | 首先、最后、最后 |
| 28 | **27** | 轻微 AI 味 | b6c29.txt | 10502 | 句式重复:96 / 结构倾向:60 | 最后、最后、最后 |
| 29 | **27** | 轻微 AI 味 | b4c14.txt | 9613 | 句式重复:96 / 结构倾向:60 | 与此同时、首先、最后 |
| 30 | **27** | 轻微 AI 味 | b7c21.txt | 8543 | 句式重复:96 / 结构倾向:60 | 与此同时、实际上、实际上 |
| 31 | **27** | 轻微 AI 味 | 部署说明.md | 6771 | 句式重复:100 / 结构倾向:60 | 首先、最后、出站 |
| 32 | **27** | 轻微 AI 味 | b7c34.txt | 6756 | 句式重复:96 / 结构倾向:60 | 不可否认、最后、最后 |
| 33 | **27** | 轻微 AI 味 | 成型车间操作规程.docx | 6436 | 句式重复:100 / 结构倾向:60 | 首先、首先、首先 |
| 34 | **27** | 轻微 AI 味 | 开发路线图.md | 5085 | 结构倾向:80 / 句式重复:72 | np、#开发路线图——换机/新、unlock |
| 35 | **27** | 轻微 AI 味 | 空压站及全厂加压泵房自控技术条件20140104.docx | 4750 | 句式重复:100 / 结构倾向:60 | 首先、1.、1. |
| 36 | **27** | 轻微 AI 味 | 全厂供水加压泵房（含雨水收集池二）自控技术条jkjkjk件20140104.docx | 4385 | 句式重复:100 / 结构倾向:60 | 1.、1.、2. |
| 37 | **27** | 轻微 AI 味 | 生阳极调试方案.docx | 2855 | 句式重复:100 / 结构倾向:60 | 4.、4.、4. |
| 38 | **27** | 轻微 AI 味 | README.md | 2547 | 句式重复:96 / 结构倾向:60 | np、np、#五灵字消战（wulin |
| 39 | **27** | 轻微 AI 味 | 索通盛源二期原料处理车间加料小车招标技术条件.docx | 1796 | 句式重复:100 / 结构倾向:60 | 1.、2.、5. |
| 40 | **26** | 轻微 AI 味 | reasoning-rule.md | 18022（截断） | 长度规律:69 / 结构倾向:40 | #ReasoningRu、#ReasoningRu、-[Bakeorreco |
| 41 | **26** | 轻微 AI 味 | 代码审计4_codeguardian.md | 17496（截断） | 句式重复:96 / 结构倾向:60 | G-、链、#代码审计4（Guard |
| 42 | **26** | 轻微 AI 味 | 挑战题库指南.md | 6106 | 句式重复:96 / 结构倾向:60 | 最后、so、np |
| 43 | **26** | 轻微 AI 味 | 任务拆解-v2.0.md | 5097 | 句式重复:100 / 结构倾向:40 | M1、M2、M4 |
| 44 | **26** | 轻微 AI 味 | MMCMICRO.TXT | 3909 | 句式重复:100 / 长度规律:71 | AI、DI、CI |
| 45 | **26** | 轻微 AI 味 | RELEASE-NOTES.md | 3719 | 结构倾向:80 / 句式重复:48 | #SWEMap发布说明、链路、链路 |
| 46 | **26** | 轻微 AI 味 | README.md | 1436 | 句式重复:96 / 结构倾向:40 | V1、x]、#StrongholdC |
| 47 | **26** | 轻微 AI 味 | 【免费课程瑞客论坛 www.ruike1.com】微信小程序实战：从0到1开发咖啡点餐系统_文件目录.txt | 1427 | 长度规律:99 / 句式重复:48 | ├──31.生成小程序码、├──31.生成小程序码、├──31.生成小程序码 |
| 48 | **25** | 轻微 AI 味 | b7c36.txt | 18004 | 结构倾向:60 / 句式重复:72 | 与此同时、与此同时、与此同时 |
| 49 | **25** | 轻微 AI 味 | AGENTS.md | 17927（截断） | 句式重复:100 / 结构倾向:40 | 最后、do、np |
| 50 | **25** | 轻微 AI 味 | 审计报告 2026-09-29-CodeGuardian.md | 17666（截断） | 句式重复:100 / 结构倾向:40 | S0、S2、S3 |

<details><summary>Top 50 完整路径</summary>

1. [38分] E:\ZCodeProjects\AI Flavor Detector\.zcode\plans\plan-sess_f6b47584-8fd7-4c64-bd2b-c019849ce974.md
2. [33分] E:\CCProjects\AutoAssetMgmtPlatform\开发文档.md
3. [33分] E:\CodexProjects\working-sheep\AGENTS.md
4. [32分] E:\CodexProjects\HearthLanzhou\docs\PROGRESS.md
5. [31分] E:\CodexProjects\HearthLanzhou\docs\03-开发计划.md
6. [30分] E:\Studying\Python\Help\5.PythonDjango讲义\C06-Database\TestDatas.md
7. [29分] D:\项目资料\酒钢三空\2.酒钢集团炼轧厂工艺装备提升及产品结构调整项目4200mm宽厚板工程-三空压站改造土建、机电设备安装施工技术规格书（2024.11.6终稿）.docx
8. [29分] E:\ZCodeProjects\wuling-clash\docs\AI生图操作手册.md
9. [29分] E:\CCProjects\GsslWebsite\gsslac-next\开发文档.md
10. [29分] E:\ZCodeProjects\OpenSCADA\docs\部署运维手册.md
11. [29分] E:\CodexProjects\HearthLanzhou\docs\01-产品设计.md
12. [29分] E:\ZCodeProjects\Control Atlas\docs\技术架构与开发任务拆解.md
13. [29分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b6c20.txt
14. [29分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b7c35.txt
15. [29分] E:\ZCodeProjects\OpenSCADA\README.md
16. [29分] E:\ZCodeProjects\SWEMap\README.md
17. [28分] E:\ZCodeProjects\Control Atlas\AGENT.md
18. [28分] E:\ZCodeProjects\tab-recorder\AGENTS.md
19. [28分] E:\ZCodeProjects\3Dviz_Hogwarts\3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\domain-validation.md
20. [28分] E:\ZCodeProjects\IndustrialAnalytics\docs\回归测试清单.md
21. [28分] E:\ZCodeProjects\tab-recorder\docs\TDD.md
22. [28分] E:\CCProjects\tab-recorder\docs\TDD.md
23. [28分] E:\ZCodeProjects\SWEMap\docs\phase-plan.md
24. [28分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b2c8.txt
25. [28分] E:\ZCodeProjects\OpenSCADA\docs\代码审计报告 2026-09-07.md
26. [27分] E:\ZCodeProjects\wuling-clash\docs\UI替换指南.md
27. [27分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b5c5.txt
28. [27分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b6c29.txt
29. [27分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b4c14.txt
30. [27分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b7c21.txt
31. [27分] E:\ZCodeProjects\IndustrialAnalytics\部署说明.md
32. [27分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b7c34.txt
33. [27分] D:\项目资料\营口忠旺铝业1.1期\项目资料\成型车间操作规程.docx
34. [27分] E:\ZCodeProjects\StrongholdClash\开发路线图.md
35. [27分] D:\项目资料\营口忠旺铝业1.1期\项目资料\空压站及全厂加压泵房自控技术条件20140104.docx
36. [27分] D:\项目资料\营口忠旺铝业2期\全厂供水加压泵房（含雨水收集池二）自控技术条jkjkjk件20140104.docx
37. [27分] D:\项目资料\营口忠旺铝业1.1期\项目资料\生阳极调试方案.docx
38. [27分] E:\ZCodeProjects\wuling-clash\README.md
39. [27分] D:\项目资料\嘉峪关索通盛源炭材料\原料库\设计资料\索通盛源二期原料处理车间加料小车招标技术条件.docx
40. [26分] E:\ZCodeProjects\3Dviz_Hogwarts\3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\reasoning-rule.md
41. [26分] E:\ZCodeProjects\IndustrialAnalytics\docs\代码审计4_codeguardian.md
42. [26分] E:\ZCodeProjects\ZiVerse\docs\挑战题库指南.md
43. [26分] E:\CCProjects\AutoAssetMgmtPlatform\docs\任务拆解-v2.0.md
44. [26分] D:\项目资料\南山煅烧\南山煅烧\资料\SST-ESR2-CLX-RLL\MMCMICRO.TXT
45. [26分] E:\ZCodeProjects\SWEMap\final\RELEASE-NOTES.md
46. [26分] E:\ZCodeProjects\StrongholdClash\README.md
47. [26分] E:\Studying\微信小程序\rk1093-微信小程序实战：从0到1开发咖啡点餐系统\【免费课程瑞客论坛 www.ruike1.com】微信小程序实战：从0到1开发咖啡点餐系统_文件目录.txt
48. [25分] E:\ZCodeProjects\LitGraph\pipeline\runs\chapters\b7c36.txt
49. [25分] E:\ZCodeProjects\OpenSCADA\AGENTS.md
50. [25分] E:\ZCodeProjects\OpenSCADA\docs\审计报告 2026-09-29-CodeGuardian.md

</details>

## 四、人工文档全量清单（按目录分组，组内按分数降序）

### 阿尔及利亚硅藻土

共 3 篇 · 平均 1.3 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 4 | 自然表达 | 附件1 自动化设计内容及要求.docx | 355 | docx | 结构倾向:20 / 连接词:0 |
| 0 | 自然表达 | 孟凯个人从业经验.docx | 258 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | M0263A1-DF-150000-006联锁控制原理说明.docx | 239 | docx | 连接词:0 / 开头结尾:0 |

### 白银铅锌厂焙烧2期

共 1 篇 · 平均 23 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 23 | 轻微 AI 味 | 参考资料\FF总线在冶金行业的应用.docx | 2004 | docx | 结构倾向:60 / 句式重复:72 |

### 包头神华0717_0748

共 3 篇 · 平均 0 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 0 | 自然表达 | 0748项目\0748项目交接资料\新建 文本文档.txt | 731 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 0717\Global\141343_21.txt | 157 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 0748项目\fra.txt | 92 | txt | 连接词:0 / 开头结尾:0 |

### 打工羊项目同步文件/完整迁移清单.md

共 1 篇 · 平均 13 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 13 | 自然表达 | 完整迁移清单.md | 2856 | md | 句式重复:48 / 结构倾向:20 |

### 大连石墨谷项目

共 4 篇 · 平均 12.3 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 25 | 轻微 AI 味 | 大连石墨谷煅烧集中控制系统方案.docx | 6501 | docx | 句式重复:100 / 结构倾向:40 |
| 12 | 自然表达 | 12.应标偏差澄清及说明.docx | 1045 | docx | 结构倾向:40 / 句式重复:24 |
| 7 | 自然表达 | 8.保证设备质量的措施.docx | 1151 | docx | 句式重复:48 / 连接词:0 |
| 5 | 自然表达 | 5.保证交货期的措施.docx | 577 | docx | 句式重复:24 / 抽象表达:6 |

### 互助低压变频

共 3 篇 · 平均 13 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 23 | 轻微 AI 味 | 规格书.docx | 4739 | docx | 句式重复:100 / 结构倾向:40 |
| 8 | 自然表达 | 智能控制系统可行性报告.docx | 1362 | docx | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 改造方案.docx | 1209 | docx | 结构倾向:20 / 句式重复:24 |

### 嘉峪关索通盛源炭材料

共 17 篇 · 平均 5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 27 | 轻微 AI 味 | 原料库\设计资料\索通盛源二期原料处理车间加料小车招标技术条件.docx | 1796 | docx | 句式重复:100 / 结构倾向:60 |
| 11 | 自然表达 | 交工资料\结算书封面.docx | 124 | docx | 长度规律:75 / 连接词:0 |
| 10 | 自然表达 | 交工资料\工程竣工资料册\封面.docx | 109 | docx | 长度规律:65 / 连接词:0 |
| 9 | 自然表达 | 原料库\交工资料\工程竣工资料册\封面.docx | 119 | docx | 长度规律:57 / 连接词:0 |
| 8 | 自然表达 | 交工资料\竣工图\索通盛源自控资料汇总_zjh\盛源工程量签发任务单\索通盛源竣工图-新\G4396-石墨化、电阻料、空压站_竣工图\G4396-2／10／14D\G4396-2／10／14DF-2 防雷设计说明书.docx | 1180 | docx | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 交工资料\竣工图\索通盛源自控资料汇总_zjh\盛源工程量签发任务单新\索通盛源设计图纸\G4396-石墨化、电阻料、空压站\G4396-2／10／14DF-2 防雷设计说明书.docx | 1180 | docx | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 交工资料\竣工图\索通盛源自控资料汇总_zjh\盛源工程量签发任务单新\索通盛源设计图纸\G4396-柴油发电机房\G4396-17DF-2 防雷设计说明书.docx | 1085 | docx | 结构倾向:20 / 句式重复:24 |
| 4 | 自然表达 | 交工资料\竣工图\索通盛源竣工图-周工审核\G4396-11D 综合管网\G4396-11D-2 设计说明书.docx | 1076 | docx | 句式重复:24 / 连接词:0 |
| 0 | 自然表达 | 原料库\交工资料\原料车间安装设备补充说明.docx | 433 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 原料库\原料车间第一批（本次）安装设备统计2024.0701.docx | 355 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 索通盛源一期安装变更说明.docx | 265 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 原料库\交工资料\IO表封面.docx | 86 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 原料库\交工资料\图纸封面.docx | 86 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 交工资料\图纸封面.docx | 84 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 交工资料\IO表封面.docx | 79 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 除尘系统\16F1FJ1XL - Modbus rtu_V16_V17__1700.5.401.1_2023-07-17_09_40_24.txt | 25 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 除尘系统\7G7F1GB1XL - Modbus rtu_V16_V17__1700.5.401.1_2023-07-17_09_38_50.txt | 25 | txt | 连接词:0 / 开头结尾:0 |

### 锦港气垫皮带

共 1 篇 · 平均 8 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 8 | 自然表达 | 电气设备及控制要求.docx | 718 | docx | 结构倾向:40 / 连接词:0 |

### 酒钢三空

共 1 篇 · 平均 29 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 29 | 轻微 AI 味 | 2.酒钢集团炼轧厂工艺装备提升及产品结构调整项目4200mm宽厚板工程-三空压站改造土建、机电设备安装施工技术规格书（2024.11.6终稿）.docx | 19378＊ | docx | 句式重复:100 / 结构倾向:60 |

### 卷烟厂除尘器

共 2 篇 · 平均 6 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 8 | 自然表达 | 南阳卷烟厂\逻辑控制说明.docx | 389 | docx | 结构倾向:40 / 连接词:0 |
| 4 | 自然表达 | 天水卷烟厂\天水烟厂丝束除尘器新增启动插板阀电控要求及说明.docx | 579 | docx | 句式重复:24 / 连接词:0 |

### 蓝星纤维干燥机

共 1 篇 · 平均 1 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 1 | 自然表达 | 蓝星干燥机改造方案.docx | 465 | docx | 连接词:3 / 开头结尾:0 |

### 洛震兰铝二厂残压机

共 1 篇 · 平均 0 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 0 | 自然表达 | IO.txt | 70 | txt | 连接词:0 / 开头结尾:0 |

### 南山煅烧

共 4 篇 · 平均 6.5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 26 | 轻微 AI 味 | 南山煅烧\资料\SST-ESR2-CLX-RLL\MMCMICRO.TXT | 3909 | txt | 句式重复:100 / 长度规律:71 |
| 0 | 自然表达 | 南山煅烧大屏资料\新建 文本文档.txt | 51 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 南山LED大屏\LED屏幕软件\SCL2008  V3.11\必看.txt | 19 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 南山煅烧\资料\SST-ESR2-CLX-RLL\Ladder Sample Code For ControlLogix\Generic\新建 文本文档.txt | 12 | txt | 连接词:0 / 开头结尾:0 |

### 宁东罐式炉改造

共 1 篇 · 平均 17 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 17 | 自然表达 | 宁东罐式炉项目_售后服务.docx | 574 | docx | 结构倾向:60 / 句式重复:24 |

### 青铜峡铝厂改造

共 4 篇 · 平均 15.3 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 18 | 自然表达 | 青铜峡旧在用程序\CXJ_qingtong\REPORT.DBF\REPORT.TXT | 122 | txt | 长度规律:91 / 结构倾向:20 |
| 18 | 自然表达 | 青铜峡旧在用程序\GLB_32v6.3_qingtong_220106\qingtong\REPORT.DBF\REPORT.TXT | 122 | txt | 长度规律:91 / 结构倾向:20 |
| 18 | 自然表达 | 青铜峡项目\CXJ_qingtong\REPORT.DBF\REPORT.TXT | 122 | txt | 长度规律:91 / 结构倾向:20 |
| 7 | 自然表达 | 青铜峡旧在用程序\CXJ_PLC5QI_202201061.TXT | 93 | txt | 句式重复:24 / 长度规律:21 |

### 山西新材料

共 4 篇 · 平均 10.5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 16 | 自然表达 | 残极清理车间_三联\备注：.txt | 152 | txt | 结构倾向:40 / 长度规律:50 |
| 16 | 自然表达 | 煅后焦_三联\备注：.txt | 151 | txt | 长度规律:54 / 结构倾向:40 |
| 5 | 自然表达 | 沥青储运\备注.txt | 62 | txt | 长度规律:30 / 连接词:0 |
| 5 | 自然表达 | 空压站\备注.txt | 62 | txt | 长度规律:30 / 连接词:0 |

### 索通二期操作站升级改造

共 2 篇 · 平均 9 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 9 | 自然表达 | 山东龙城新增配料秤修改记录.docx | 715 | docx | 句式重复:48 / 长度规律:10 |
| 9 | 自然表达 | 新增报警变更.txt | 274 | txt | 长度规律:30 / 结构倾向:20 |

### 索通临邑齐力

共 3 篇 · 平均 4.7 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 14 | 自然表达 | 煅烧控制区\港晖皮带秤.docx | 197 | docx | 句式重复:72 / 长度规律:23 |
| 0 | 自然表达 | 动力控制区\煅烧脱硫\STTL_HMI\PAS\DelList.txt | 23 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 动力控制区\煅烧脱硫\STTL_HMI\yg1105\PAS\DelList.txt | 23 | txt | 连接词:0 / 开头结尾:0 |

### 王洼选煤厂

共 2 篇 · 平均 6 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 8 | 自然表达 | 通用授权\通用授权支持的软件.txt | 143 | txt | 结构倾向:20 / 长度规律:24 |
| 4 | 自然表达 | 20260106\天津矿嘉收尘器\新增除尘器记录.txt | 265 | txt | 结构倾向:20 / 连接词:0 |

### 迅雷下载/cat-catch-2.6.1

共 2 篇 · 平均 4.5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 5 | 自然表达 | README_en.md | 2708 | md | 句式重复:24 / 长度规律:10 |
| 4 | 自然表达 | .github\ISSUE_TEMPLATE\功能-添加-修改-增强-请求.md | 90 | md | 长度规律:27 / 连接词:0 |

### 迅雷下载/PDF工具箱

共 2 篇 · 平均 2.5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 5 | 自然表达 | OCR使用.txt | 123 | txt | 句式重复:24 / 长度规律:8 |
| 0 | 自然表达 | 蓝奏.txt | 43 | txt | 连接词:0 / 开头结尾:0 |

### 亚控KingSCADA资料/2KingSCADA3.8新锁机器码更新指南.docx

共 1 篇 · 平均 0 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 0 | 自然表达 | 2KingSCADA3.8新锁机器码更新指南.docx | 278 | docx | 连接词:0 / 开头结尾:0 |

### 亚控KingSCADA资料/软件安装包

共 5 篇 · 平均 4 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 16 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\BIN\program files\KingSCADA3.8\SDK\C#\API_EXAMPLE\kxTVAPIDemo\obj\x86\Release\kxTVAPIDemo.csproj.FileListAbsolute.txt | 660 | txt | 句式重复:48 / 长度规律:30 |
| 4 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\DCOMConfig\Server_Config\Description document.txt | 102 | txt | 长度规律:28 / 连接词:0 |
| 0 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\BIN\Driver\OMRON_Ethernet.ini使用说明.txt | 278 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\DCOMConfig\Client_Config\Description document.txt | 26 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\DCOMConfig\Server_Config\OPCname.txt | 20 | txt | 连接词:0 / 开头结尾:0 |

### 营口忠旺铝业1.1期

共 4 篇 · 平均 20.3 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 27 | 轻微 AI 味 | 项目资料\成型车间操作规程.docx | 6436 | docx | 句式重复:100 / 结构倾向:60 |
| 27 | 轻微 AI 味 | 项目资料\空压站及全厂加压泵房自控技术条件20140104.docx | 4750 | docx | 句式重复:100 / 结构倾向:60 |
| 27 | 轻微 AI 味 | 项目资料\生阳极调试方案.docx | 2855 | docx | 句式重复:100 / 结构倾向:60 |
| 0 | 自然表达 | 项目资料\空压站和全厂加压泵房自控系统报价函.docx | 168 | docx | 连接词:0 / 开头结尾:0 |

### 营口忠旺铝业1.2期

共 4 篇 · 平均 3.5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 4 | 自然表达 | 生阳极备份\项目资料\1.2期-成型自控招标说明.docx | 1261 | docx | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | 生阳极备份\项目资料\1.2期-成型自控招标说明_1.docx | 1261 | docx | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | 生阳极备份\项目资料\成型车间招标澄清.docx | 55 | docx | 长度规律:29 / 连接词:0 |
| 2 | 自然表达 | 生阳极备份\项目资料\to 张庆勇-成型车间招标澄清 - 20170802.docx | 529 | docx | 长度规律:12 / 连接词:0 |

### 营口忠旺铝业2期

共 5 篇 · 平均 5.4 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 27 | 轻微 AI 味 | 全厂供水加压泵房（含雨水收集池二）自控技术条jkjkjk件20140104.docx | 4385 | docx | 句式重复:100 / 结构倾向:60 |
| 0 | 自然表达 | 四期煅烧自控二次澄清-20181103.docx | 549 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 自控澄清.docx | 441 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 空压站技术协议变更.docx | 216 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 设计院图纸\图纸问题.docx | 30 | docx | 连接词:0 / 开头结尾:0 |

### 云南索通

共 8 篇 · 平均 1 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 8 | 自然表达 | tmp_tag\TAG\.zcode\plans\plan-sess_14b824f7-9c21-4b67-8b99-e47b718cad02.md | 993 | md | 结构倾向:40 / 连接词:0 |
| 0 | 自然表达 | 焙烧一车间\20260727焙烧176脱硝\20260727焙烧176脱硝\OPC\UaClient\Trace\CcUaDAS.txt | 181 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 焙烧二车间\1号编组解机器人\机器人程序\Library\DelList.txt | 16 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 焙烧二车间\1号编组解机器人\机器人程序\PAS\DelList.txt | 16 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 焙烧二车间\2号编解组机器人\nanxiantiaowanABB\Library\DelList.txt | 16 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 焙烧二车间\2号编解组机器人\nanxiantiaowanABB\PAS\DelList.txt | 16 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 焙烧二车间\1号编组解机器人\机器人程序\ScriptLib\DelList.txt | 3 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 焙烧二车间\2号编解组机器人\nanxiantiaowanABB\ScriptLib\DelList.txt | 3 | txt | 连接词:0 / 开头结尾:0 |

### 中秋1井

共 3 篇 · 平均 4 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 4 | 自然表达 | modbus_config.txt | 733 | txt | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | 巴州嘉华_库尔勒\MK\modbus_config.txt | 733 | txt | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | 程序与组态画面备份\巴州嘉华_库尔勒\modbus_config.txt | 733 | txt | 句式重复:24 / 连接词:0 |

### Assets/dataset

共 14 篇 · 平均 4.5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 12 | 自然表达 | chinese-poetry\五代诗词\huajianji\README.md | 520 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | chinese-poetry\诗经\README.md | 405 | md | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | chinese-dictionary\character\README.md | 495 | md | 句式重复:72 / 连接词:0 |
| 9 | 自然表达 | chinese-poetry\水墨唐诗\README.md | 284 | md | 句式重复:48 / 长度规律:11 |
| 7 | 自然表达 | chinese-poetry\README.md | 5691 | md | 句式重复:48 / 连接词:0 |
| 4 | 自然表达 | chinese-poetry\纳兰性德\README.md | 451 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | chinese-poetry\四书五经\README.md | 320 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | chinese-xinhua\scripts\README.md | 225 | md | 结构倾向:20 / 长度规律:1 |
| 0 | 自然表达 | idiom-database\README.md | 1047 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | chinese-poetry\rank\README.md | 782 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | chinese-poetry\strains\README.md | 489 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | chinese-poetry\幽梦影\README.md | 226 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | chinese-dictionary\idiom\README.md | 140 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | chinese-dictionary\word\README.md | 137 | md | 连接词:0 / 开头结尾:0 |

### CCProjects/AutoAssetMgmtPlatform

共 24 篇 · 平均 9.5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 33 | 轻微 AI 味 | 开发文档.md | 13359 | md | 结构倾向:80 / 句式重复:100 |
| 26 | 轻微 AI 味 | docs\任务拆解-v2.0.md | 5097 | md | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | CLAUDE.md | 5918 | md | 结构倾向:80 / 句式重复:48 |
| 20 | 自然表达 | docs\数据库字典.md | 8670 | md | 句式重复:96 / 结构倾向:20 |
| 18 | 自然表达 | docs\项目进度.md | 17678＊ | md | 结构倾向:40 / 句式重复:48 |
| 16 | 自然表达 | .zcode\plans\plan-sess_d4e1a67b-30e0-4b82-b4e1-26b232877557.md | 1923 | md | 结构倾向:60 / 句式重复:24 |
| 15 | 自然表达 | docs\审计报告-codeguardian-2026-10-09.md | 4701 | md | 句式重复:72 / 结构倾向:20 |
| 12 | 自然表达 | .zcode\plans\plan-sess_d43c4a69-ea53-4be0-97bb-40cbb421aa89.md | 2222 | md | 结构倾向:40 / 句式重复:24 |
| 11 | 自然表达 | docs\开发文档-v2.0.md | 11536 | md | 句式重复:48 / 结构倾向:20 |
| 8 | 自然表达 | .zcode\plans\plan-sess_fb746ca1-7de8-4646-9e93-51c4a479b948.md | 1817 | md | 结构倾向:40 / 抽象表达:3 |
| 5 | 自然表达 | backend\.pytest_cache\README.md | 259 | md | 长度规律:30 / 连接词:0 |
| 5 | 自然表达 | discovery\.pytest_cache\README.md | 259 | md | 长度规律:30 / 连接词:0 |
| 5 | 自然表达 | probe\.pytest_cache\README.md | 259 | md | 长度规律:30 / 连接词:0 |
| 4 | 自然表达 | .zcode\plans\plan-sess_09e3ae3e-705d-4f17-b824-bbcfa1faa45b.md | 3489 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | ui-prototype\README.md | 1188 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | discovery\README.md | 777 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | probe\reports\passive_proof_20261009_183814.txt | 596 | txt | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | probe\reports\passive_proof_20260821_091713.txt | 585 | txt | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | probe\reports\passive_proof_20260821_092233.txt | 585 | txt | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | probe\reports\passive_proof_20260821_091645.txt | 567 | txt | 结构倾向:20 / 连接词:0 |
| 0 | 自然表达 | probe\README.md | 981 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | probe\reports\passive_proof_20260821_091604.txt | 667 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | probe\reports\passive_proof_20260821_091624.txt | 664 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | PostgreSQL.txt | 20 | txt | 连接词:0 / 开头结尾:0 |

### CCProjects/ExcelAnalysis

共 1 篇 · 平均 4 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 4 | 自然表达 | CLAUDE.local.md | 144 | md | 结构倾向:20 / 连接词:0 |

### CCProjects/GsslWebsite

共 10 篇 · 平均 12.8 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 29 | 轻微 AI 味 | gsslac-next\开发文档.md | 15350 | md | 句式重复:100 / 结构倾向:60 |
| 19 | 自然表达 | gsslac-next\debug_notes.md | 4330 | md | 句式重复:96 / 结构倾向:20 |
| 19 | 自然表达 | 项目学习\00-学习路线.md | 996 | md | 结构倾向:60 / 句式重复:48 |
| 17 | 自然表达 | gsslac-next\out\about\index.txt | 17300 | txt | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | gsslac-next\out\about\company\index.txt | 14488 | txt | 结构倾向:40 / 句式重复:48 |
| 14 | 自然表达 | 公司简介.docx | 1037 | docx | 长度规律:27 / 结构倾向:20 |
| 11 | 自然表达 | gsslac-next\out\cases\index.txt | 17577 | txt | 句式重复:48 / 结构倾向:20 |
| 4 | 自然表达 | gsslac-next\CLAUDE.md | 693 | md | 句式重复:24 / 连接词:0 |
| 0 | 自然表达 | gsslac-next\AGENTS.md | 279 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | gsslac-next\out\robots.txt | 94 | txt | 连接词:0 / 开头结尾:0 |

### CCProjects/SnakeGame

共 1 篇 · 平均 12 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 12 | 自然表达 | CLAUDE.md | 677 | md | 结构倾向:40 / 句式重复:24 |

### CCProjects/StockAnalysis

共 1 篇 · 平均 5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 5 | 自然表达 | .pytest_cache\README.md | 259 | md | 长度规律:30 / 连接词:0 |

### CCProjects/tab-recorder

共 6 篇 · 平均 15.7 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 28 | 轻微 AI 味 | docs\TDD.md | 17199＊ | md | 句式重复:96 / 结构倾向:60 |
| 25 | 轻微 AI 味 | README.md | 2235 | md | 句式重复:96 / 结构倾向:40 |
| 23 | 轻微 AI 味 | docs\PRD.md | 8343 | md | 结构倾向:80 / 句式重复:48 |
| 9 | 自然表达 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\main\assets\res\GlossaryTemplate.txt | 57 | txt | 长度规律:30 / 结构倾向:20 |
| 9 | 自然表达 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\side-panel\assets\res\GlossaryTemplate.txt | 57 | txt | 长度规律:30 / 结构倾向:20 |
| 0 | 自然表达 | .diag-profile\Default\Extensions\iikmkjmpaadaobahmlepeloendndfphd\5.5.1_0\vendor\saveas\LICENSE.md | 908 | md | 连接词:0 / 开头结尾:0 |

### CodexProjects/HearthLanzhou

共 8 篇 · 平均 18 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 32 | 轻微 AI 味 | docs\PROGRESS.md | 15245 | md | 结构倾向:80 / 句式重复:96 |
| 31 | 轻微 AI 味 | docs\03-开发计划.md | 9146 | md | 句式重复:100 / 结构倾向:60 |
| 29 | 轻微 AI 味 | docs\01-产品设计.md | 12239 | md | 句式重复:100 / 结构倾向:60 |
| 13 | 自然表达 | docs\README.md | 1237 | md | 结构倾向:40 / 句式重复:24 |
| 13 | 自然表达 | cloudfunctions\README.md | 680 | md | 长度规律:38 / 结构倾向:20 |
| 11 | 自然表达 | .zcode\plans\plan-sess_92911e27-79f3-4815-b4f8-152956b514aa.md | 1646 | md | 句式重复:48 / 结构倾向:20 |
| 8 | 自然表达 | .zcode\plans\plan-sess_5d024d63-4074-47ea-8d08-832085411be0.md | 1945 | md | 结构倾向:20 / 句式重复:24 |
| 7 | 自然表达 | data\shops-import-guide.md | 2258 | md | 句式重复:48 / 连接词:0 |

### CodexProjects/working-sheep

共 13 篇 · 平均 17.2 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 33 | 轻微 AI 味 | AGENTS.md | 7931 | md | 结构倾向:80 / 句式重复:100 |
| 24 | 轻微 AI 味 | docs\CODING_LESSONS.md | 13727 | md | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | docs\材料升级表.md | 9006 | md | 句式重复:96 / 结构倾向:40 |
| 23 | 轻微 AI 味 | docs\宝箱开出物品表.md | 3503 | md | 句式重复:100 / 结构倾向:40 |
| 19 | 自然表达 | docs\PROGRESS.md | 18384＊ | md | 结构倾向:60 / 句式重复:48 |
| 19 | 自然表达 | docs\探险页面重构方案.md | 6894 | md | 句式重复:96 / 结构倾向:20 |
| 19 | 自然表达 | docs\V4.1_开发任务单.md | 3283 | md | 结构倾向:60 / 句式重复:48 |
| 19 | 自然表达 | docs\食材&道具格产出物品表.md | 1188 | md | 句式重复:72 / 结构倾向:40 |
| 17 | 自然表达 | docs\UI替换操作手册.md | 5174 | md | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | 代码评审.md | 157 | md | 结构倾向:60 / 长度规律:18 |
| 7 | 自然表达 | docs\装饰物factoryKind清单.md | 193 | md | 结构倾向:20 / 连接词:14 |
| 4 | 自然表达 | CLAUDE.md | 1342 | md | 结构倾向:20 / 连接词:0 |
| 0 | 自然表达 | _legacy\README.md | 890 | md | 连接词:2 / 开头结尾:0 |

### IRAN_SALCO

共 41 篇 · 平均 10.9 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 21 | 轻微 AI 味 | OperationManual\OperationManual_Ev1\6011OperationManual_En.docx | 13374 | docx | 句式重复:100 / 结构倾向:20 |
| 20 | 自然表达 | 工作联系\技术协议交流.docx | 616 | docx | 句式重复:72 / 长度规律:58 |
| 19 | 自然表达 | 发货资料\自控系统安装使用说明.docx | 10956 | docx | 句式重复:72 / 结构倾向:40 |
| 17 | 自然表达 | OperationManual\OperationManual_E\6011OperationManua_E.docx | 16676＊ | docx | 句式重复:100 / 长度规律:10 |
| 17 | 自然表达 | OperationManual\OperationManual_Ev1\6011OperationManua_E1.docx | 16676＊ | docx | 句式重复:100 / 长度规律:10 |
| 17 | 自然表达 | OperationManual\OperationManual_Ev1\6081OperationManual_En .docx | 14448 | docx | 句式重复:100 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_E\6031400OperationManua_E.docx | 16734＊ | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_Ev1\6031400OperationManua_E.docx | 16734＊ | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_E\6031200OperationManua_E.docx | 16715＊ | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_Ev1\6031200OperationManua_E.docx | 16715＊ | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_E\6061OperationManua_E.docx | 15248 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_Ev1\6061OperationManua_E.docx | 15248 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_E\6091OperationManua_E.docx | 13683 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_E\6081OperationManua_E.docx | 13395 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_Ev1\6081OperationManua_E.docx | 13395 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_E\6033OperationManua_E.docx | 12796 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_Ev1\6033OperationManua_E1.docx | 12796 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_E\6051OperationManua_E.docx | 1042 | docx | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | OperationManual\OperationManual_Ev1\6051OperationManua_E.docx | 1042 | docx | 句式重复:96 / 长度规律:10 |
| 14 | 自然表达 | OperationManual\OperationManual_E\6071OperationManua_E.docx | 16704＊ | docx | 句式重复:96 / 连接词:0 |
| 14 | 自然表达 | OperationManual\OperationManual_Ev1\6071OperationManua_E.docx | 16704＊ | docx | 句式重复:96 / 连接词:0 |
| 11 | 自然表达 | OperationManual\OperationManual_E\6031100OperationManua_E.docx | 16750＊ | docx | 句式重复:72 / 连接词:0 |
| 11 | 自然表达 | OperationManual\OperationManual_Ev1\6031100OperationManua_E.docx | 16750＊ | docx | 句式重复:72 / 连接词:0 |
| 11 | 自然表达 | OperationManual\OperationManual_Ev1\6031OperationManual_En1.docx | 16745＊ | docx | 句式重复:72 / 连接词:0 |
| 11 | 自然表达 | OperationManual\OperationManual_E\6021OperationManua_E.docx | 16693＊ | docx | 句式重复:72 / 连接词:0 |
| 11 | 自然表达 | OperationManual\OperationManual_Ev1\6021OperationManua_E1.docx | 16693＊ | docx | 句式重复:72 / 连接词:0 |
| 11 | 自然表达 | 技术文档\Windows Server 2012 R2路由功能部署.docx | 334 | docx | 句式重复:48 / 结构倾向:20 |
| 8 | 自然表达 | 技术文档\Windows server 2008 R2充当路由器实现网络的互联.docx | 3557 | docx | 句式重复:48 / 连接词:5 |
| 8 | 自然表达 | 招投标\投标澄清.docx | 380 | docx | 结构倾向:20 / 句式重复:24 |
| 5 | 自然表达 | 技术文档\wincc安装需求报错.docx | 799 | docx | 结构倾向:20 / 连接词:4 |
| 5 | 自然表达 | 其他厂家资料\黑法净化\黑法系统控制要求(补充).txt | 292 | txt | 结构倾向:20 / 长度规律:7 |
| 4 | 自然表达 | 技术文档\wincc连远程OPC Server.docx | 577 | docx | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | 订货相关\现场变更\变更项.docx | 430 | docx | 结构倾向:20 / 连接词:0 |
| 1 | 自然表达 | 工作联系\缺少图纸清单.docx | 182 | docx | 长度规律:5 / 连接词:0 |
| 0 | 自然表达 | 招投标\中色伊朗南方铝_2标段_技术协议补充说明.docx | 537 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 其他厂家资料\Innovatherm\0101S10-P-CON 043 INV燃烧控制系统随机资料\Leisenburg燃烧控制系统随机资料-6041CP005\随机资料封面.docx | 179 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 工作联系\图纸疑问.docx | 161 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 其他厂家资料\威海正大天车加料\天车加料原理图瑕疵.docx | 136 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 技术文档\命令行安装net3.5.docx | 82 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 技术文档\wincc子面板中访问不带前缀的变量.docx | 53 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 其他厂家资料\电解水处理器电解阻垢器\电解水处理器电解阻垢器程序180312\密码.txt | 6 | txt | 连接词:0 / 开头结尾:0 |

### PyCodes/.pytest_cache

共 1 篇 · 平均 5 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 5 | 自然表达 | README.md | 252 | md | 长度规律:30 / 连接词:0 |

### PyCodes/Reader

共 7 篇 · 平均 9.6 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 19 | 自然表达 | db\story_catalog.txt | 136 | txt | 长度规律:100 / 句式重复:24 |
| 18 | 自然表达 | db\books\昆虫记.txt | 150 | txt | 结构倾向:60 / 长度规律:40 |
| 10 | 自然表达 | db\books\三国演义.txt | 352 | txt | 长度规律:32 / 结构倾向:20 |
| 9 | 自然表达 | db\books\恐龙大冒险.txt | 117 | txt | 长度规律:30 / 结构倾向:20 |
| 8 | 自然表达 | db\books\天龙八部.txt | 97 | txt | 结构倾向:40 / 连接词:0 |
| 3 | 自然表达 | db\books\西游记.txt | 143 | txt | 长度规律:20 / 连接词:0 |
| 0 | 自然表达 | db\books\倚天屠龙记.txt | 30 | txt | 连接词:0 / 开头结尾:0 |

### PyCodes/test

共 1 篇 · 平均 2 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 2 | 自然表达 | txt_RW.txt | 29 | txt | 长度规律:10 / 连接词:0 |

### Studying/微信小程序

共 1 篇 · 平均 26 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 26 | 轻微 AI 味 | rk1093-微信小程序实战：从0到1开发咖啡点餐系统\【免费课程瑞客论坛 www.ruike1.com】微信小程序实战：从0到1开发咖啡点餐系统_文件目录.txt | 1427 | txt | 长度规律:99 / 句式重复:48 |

### Studying/Python

共 17 篇 · 平均 3.9 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 30 | 轻微 AI 味 | Help\5.PythonDjango讲义\C06-Database\TestDatas.md | 1807 | md | 长度规律:100 / 句式重复:72 |
| 11 | 自然表达 | Document\python list排序详解.docx | 586 | docx | 句式重复:72 / 连接词:0 |
| 10 | 自然表达 | Document\windows安装python.docx | 3468 | docx | 句式重复:48 / 长度规律:10 |
| 8 | 自然表达 | Help\1.Anaconda、jupyter 、pycharm使用教程\小白专用-关于git和Pycharm同步的方法.docx | 689 | docx | 结构倾向:20 / 句式重复:24 |
| 5 | 自然表达 | Help\5.PythonDjango讲义\C06-Database\MySQL_Log.md | 285 | md | 长度规律:35 / 连接词:0 |
| 2 | 自然表达 | Help\2.linux\小白专用-Ubuntu虚拟机的安装6.0.docx | 660 | docx | 长度规律:10 / 连接词:0 |
| 0 | 自然表达 | Document\List comprehension(列表推导式).docx | 877 | docx | 连接词:2 / 开头结尾:0 |
| 0 | 自然表达 | Lessons\路飞学城_8天高强度Python训练营\__MACOSX\8天高强度Python训练营day5-8天课件\Day 7 Web开发初探\._Day 7 Web开发初探.md | 382 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Document\【酱酱的报名大礼包】欢迎进入专业课\python一键安装神器\【酱酱的神秘礼包】安装教程~.docx | 339 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Lessons\路飞学城_8天高强度Python训练营\__MACOSX\8天高强度Python训练营day1-4天课件\._路飞学城8天Python集训营2次作业题目要求.md | 259 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Help\6.Python爬虫案例解析\6.scrapy的安装.docx | 209 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Help\6.Python爬虫案例解析\5.tesseract识别验证码.docx | 181 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Document\【酱酱的报名大礼包】欢迎进入专业课\第0关副本\第0个副本.docx | 127 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Document\Ubuntu下deb安装方法.docx | 116 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Help\史上最全Python笔记.txt | 95 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Help\2.linux\开启虚拟机黑屏。虚拟机没有64位解决办法.docx | 92 | docx | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | Document\pip命令.docx | 72 | docx | 连接词:0 / 开头结尾:0 |

### Virtual Machines/MyXPsp2EN

共 1 篇 · 平均 2 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 2 | 自然表达 | 0_LBXreadme.txt | 85 | txt | 长度规律:10 / 连接词:0 |

### ZCodeProjects/3Dviz_Hogwarts

共 71 篇 · 平均 10.7 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 28 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\domain-validation.md | 18142＊ | md | 长度规律:85 / 结构倾向:40 |
| 26 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\reasoning-rule.md | 18022＊ | md | 长度规律:69 / 结构倾向:40 |
| 25 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\tool-adapter.md | 8572 | md | 句式重复:96 / 长度规律:47 |
| 22 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\style-profile.md | 9010 | md | 句式重复:72 / 长度规律:49 |
| 22 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\blueprint.md | 6184 | md | 句式重复:72 / 长度规律:48 |
| 21 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\abstract-systems-data.md | 6244 | md | 句式重复:72 / 长度规律:44 |
| 21 | 轻微 AI 味 | 投稿素材\投稿_AutoClaw创造力挑战第六期_视频创作赛道.docx | 3208 | docx | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\linear-algebra.md | 4957 | md | 句式重复:72 / 长度规律:29 |
| 18 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\lighting-profile.md | 6393 | md | 句式重复:48 / 长度规律:46 |
| 17 | 自然表达 | 3dviz-pro-max\README.md | 17019＊ | md | 句式重复:96 / 长度规律:10 |
| 17 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\material-profile.md | 5732 | md | 句式重复:48 / 长度规律:37 |
| 17 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\object-archetype.md | 5384 | md | 句式重复:48 / 长度规律:41 |
| 17 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\waves-optics-fields.md | 5034 | md | 句式重复:48 / 长度规律:40 |
| 17 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\theme-profile.md | 4867 | md | 句式重复:48 / 长度规律:38 |
| 17 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\docs\design-system.md | 4048 | md | 句式重复:48 / 长度规律:40 |
| 16 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\physical-behavior.md | 5271 | md | 句式重复:72 / 结构倾向:20 |
| 16 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\calculus-fields.md | 4878 | md | 句式重复:48 / 长度规律:33 |
| 16 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\subject-clarity-and-motion.md | 4106 | md | 句式重复:72 / 长度规律:32 |
| 16 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\README.md | 2491 | md | 句式重复:96 / 长度规律:10 |
| 14 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\SKILL.md | 9357 | md | 句式重复:72 / 长度规律:20 |
| 14 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\architecture-interiors.md | 5183 | md | 句式重复:48 / 结构倾向:20 |
| 14 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\environments-dioramas.md | 4319 | md | 句式重复:48 / 结构倾向:20 |
| 14 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\earth-environment.md | 4013 | md | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\kits\README.md | 15159 | md | 句式重复:72 / 长度规律:14 |
| 13 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-index.md | 4671 | md | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\molecules-materials.md | 3044 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\output-profile.md | 3764 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\motion-profile.md | 3449 | md | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\geometry-profile.md | 3578 | md | 句式重复:48 / 结构倾向:20 |
| 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\object-craft.md | 11751 | md | 句式重复:48 / 长度规律:10 |
| 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\object-reasoning.md | 9862 | md | 句式重复:48 / 长度规律:10 |
| 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\blender-threejs-handoff.md | 8923 | md | 句式重复:48 / 长度规律:10 |
| 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\characters-motion-art.md | 3049 | md | 结构倾向:20 / 句式重复:24 |
| 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\interaction-profile.md | 3025 | md | 结构倾向:20 / 句式重复:24 |
| 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\anatomy-structures.md | 2818 | md | 结构倾向:20 / 句式重复:24 |
| 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\logic-circuits.md | 2041 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\CHANGELOG.md | 17048＊ | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | scene\docs\validation-report.md | 4351 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\operations-logistics.md | 3639 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\inspection-pattern.md | 3215 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\twisty-puzzles.md | 2677 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\composition-profile.md | 2384 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\products-assemblies.md | 2273 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\algorithms-data-structures.md | 2207 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\validation-profile.md | 2120 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\physiology-biomechanics.md | 2084 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\robotics-control.md | 1934 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\astronomy-space.md | 1838 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\soft-fluid-thermal.md | 1702 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\spatial-puzzles.md | 1643 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\probability-statistics.md | 1503 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\solid-geometry.md | 1265 | md | 结构倾向:20 / 句式重复:24 |
| 7 | 自然表达 | 3dviz-pro-max\CONTRIBUTING.md | 4158 | md | 句式重复:48 / 连接词:0 |
| 7 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\reasoning-and-checks.md | 3695 | md | 句式重复:48 / 连接词:0 |
| 7 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\scaffold-vite-threejs\README.md | 3413 | md | 句式重复:48 / 连接词:0 |
| 7 | 自然表达 | scene\docs\design-system.md | 3013 | md | 句式重复:24 / 长度规律:22 |
| 7 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\docs\validation-report.md | 2056 | md | 句式重复:48 / 连接词:0 |
| 5 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\lighting-direction-and-scale.md | 4342 | md | 句式重复:24 / 长度规律:12 |
| 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\physical-interaction.md | 6650 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\design-synthesis.md | 4293 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\checklists\inspection-per-frame.md | 4168 | md | 长度规律:27 / 连接词:0 |
| 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\presentation-profile.md | 2457 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\rigid-mechanics.md | 2439 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\topology-symmetry.md | 2036 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | 设计系统\骨架与关键词.md | 92 | md | 结构倾向:20 / 连接词:0 |
| 3 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\checklists\visual-anti-slop.md | 4607 | md | 长度规律:20 / 连接词:0 |
| 3 | 自然表达 | 设计说明.md | 130 | md | 抽象表达:18 / 连接词:0 |
| 0 | 自然表达 | 3dviz-pro-max\AGENTS.md | 3321 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\motion-and-state.md | 2402 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\research-and-truth.md | 1761 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | 3dviz-pro-max\SECURITY.md | 1507 | md | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/Across 1000

共 4 篇 · 平均 11.8 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 16 | 自然表达 | docs\HANDOFF.md | 3083 | md | 句式重复:100 / 抽象表达:4 |
| 12 | 自然表达 | design\美术生成规格.md | 3170 | md | 句式重复:72 / 长度规律:10 |
| 11 | 自然表达 | .zcode\plans\plan-sess_72ce1815-829d-4879-b101-6ffd4d813cce.md | 1529 | md | 句式重复:48 / 结构倾向:20 |
| 8 | 自然表达 | AGENTS.md | 3916 | md | 结构倾向:40 / 抽象表达:2 |

### ZCodeProjects/AI Flavor Detector

共 2 篇 · 平均 25 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 38 | 轻微 AI 味 | .zcode\plans\plan-sess_f6b47584-8fd7-4c64-bd2b-c019849ce974.md | 4651 | md | 结构倾向:100 / 句式重复:96 |
| 12 | 自然表达 | .zcode\plans\plan-sess_5b88fe46-7807-422e-8d39-305201cd9d6e.md | 2497 | md | 结构倾向:40 / 句式重复:24 |

### ZCodeProjects/assets

共 1 篇 · 平均 0 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 0 | 自然表达 | README.md | 228 | md | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/concept-video

共 6 篇 · 平均 8.7 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 15 | 自然表达 | 2026-11-11-记忆重写\文档\调研.md | 4835 | md | 结构倾向:40 / 句式重复:48 |
| 12 | 自然表达 | 2026-11-11-单词捞不出来\文档\调研.md | 2335 | md | 结构倾向:40 / 句式重复:24 |
| 9 | 自然表达 | 2026-11-11-单词捞不出来\文档\视频文稿.md | 3253 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | 2026-11-11-记忆重写\文档\视频文稿.md | 3793 | md | 结构倾向:40 / 连接词:0 |
| 4 | 自然表达 | AGENTS.md | 803 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | research-refs\loftus_text.txt | 45 | txt | 句式重复:24 / 连接词:0 |

### ZCodeProjects/Control Atlas

共 12 篇 · 平均 15.3 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 29 | 轻微 AI 味 | docs\技术架构与开发任务拆解.md | 11541 | md | 句式重复:100 / 结构倾向:60 |
| 28 | 轻微 AI 味 | AGENT.md | 18460＊ | md | 句式重复:96 / 结构倾向:60 |
| 23 | 轻微 AI 味 | docs\v1.6 工程深化设计（ACAD-E借鉴+QET符号重绘）.md | 12277 | md | 句式重复:100 / 结构倾向:40 |
| 23 | 轻微 AI 味 | docs\未实现功能与迭代候选.md | 4322 | md | 结构倾向:80 / 句式重复:48 |
| 21 | 轻微 AI 味 | docs\数据库 ER 图与 C# 核心类设计.md | 16160＊ | md | 句式重复:100 / 结构倾向:20 |
| 17 | 自然表达 | TROUBLESHOOTING.md | 9203 | md | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | docs\UX 参考研究.md | 2487 | md | 结构倾向:80 / 抽象表达:4 |
| 12 | 自然表达 | .zcode\plans\plan-session_6890afd15bd64894bfe9b137d1497dfc.md | 2110 | md | 结构倾向:40 / 句式重复:24 |
| 6 | 自然表达 | docs\首次出图验收.md | 1052 | md | 结构倾向:20 / 抽象表达:10 |
| 4 | 自然表达 | .zcode\plans\plan-sess_2dfd1c44-ed17-40dc-a34a-09396e26b110.md | 2552 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | src\Vendor\netDxf\NOTICE.md | 603 | md | 结构倾向:20 / 连接词:2 |
| 0 | 自然表达 | src\Vendor\netDxf\GTE\README.md | 687 | md | 连接词:2 / 开头结尾:0 |

### ZCodeProjects/dataease-dev-v2

共 22 篇 · 平均 8.7 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 20 | 自然表达 | docs\use-cases.md | 1817 | md | 长度规律:79 / 结构倾向:40 |
| 16 | 自然表达 | docs\README.zh-Hant.md | 5247 | md | 句式重复:96 / 长度规律:10 |
| 16 | 自然表达 | docs\README.tr.md | 4569 | md | 句式重复:96 / 长度规律:10 |
| 12 | 自然表达 | README.md | 6011 | md | 句式重复:72 / 长度规律:10 |
| 12 | 自然表达 | docs\README.de.md | 4811 | md | 句式重复:72 / 长度规律:10 |
| 12 | 自然表达 | docs\README.fr.md | 4770 | md | 句式重复:72 / 长度规律:10 |
| 12 | 自然表达 | docs\README.es.md | 4604 | md | 句式重复:72 / 长度规律:10 |
| 12 | 自然表达 | docs\README.id.md | 4540 | md | 句式重复:72 / 长度规律:10 |
| 12 | 自然表达 | docs\README.pt-br.md | 4532 | md | 句式重复:72 / 长度规律:10 |
| 12 | 自然表达 | docs\README.en.md | 4400 | md | 句式重复:72 / 长度规律:10 |
| 11 | 自然表达 | docs\README.ja.md | 3792 | md | 句式重复:72 / 连接词:0 |
| 11 | 自然表达 | docs\README.ko.md | 3644 | md | 句式重复:72 / 连接词:0 |
| 7 | 自然表达 | docs\README.ar.md | 4321 | md | 句式重复:48 / 连接词:0 |
| 6 | 自然表达 | CODE_OF_CONDUCT.md | 4446 | md | 句式重复:24 / 长度规律:14 |
| 4 | 自然表达 | CONTRIBUTING.md | 1644 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | core\core-frontend\README.md | 1337 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | .github\PULL_REQUEST_TEMPLATE.md | 340 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | SECURITY.md | 223 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | .github\ISSUE_TEMPLATE\bug---.md | 180 | md | 结构倾向:20 / 连接词:0 |
| 0 | 自然表达 | .github\ISSUE_TEMPLATE\----.md | 136 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | installer\README.md | 120 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .github\ISSUE_TEMPLATE\question.md | 112 | md | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/Down 1000

共 8 篇 · 平均 14 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 25 | 轻微 AI 味 | docs\superpowers\plans\2026-09-25-down-1000-v1.md | 7867 | md | 结构倾向:80 / 句式重复:48 |
| 20 | 自然表达 | design\美术生成规格.md | 6318 | md | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | README.md | 2774 | md | 结构倾向:60 / 句式重复:48 |
| 19 | 自然表达 | .zcode\plans\plan-sess_a2606c51-bc81-4e5f-b41d-790541d4299b.md | 1644 | md | 句式重复:72 / 结构倾向:40 |
| 15 | 自然表达 | docs\HANDOFF.md | 13020 | md | 结构倾向:40 / 句式重复:48 |
| 6 | 自然表达 | AGENTS.md | 492 | md | 结构倾向:20 / 长度规律:16 |
| 4 | 自然表达 | dist\assets\art\README.md | 413 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | public\assets\art\README.md | 413 | md | 句式重复:24 / 连接词:0 |

### ZCodeProjects/IndustrialAnalytics

共 16 篇 · 平均 18.6 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 28 | 轻微 AI 味 | docs\回归测试清单.md | 17738＊ | md | 句式重复:96 / 结构倾向:60 |
| 27 | 轻微 AI 味 | 部署说明.md | 6771 | md | 句式重复:100 / 结构倾向:60 |
| 26 | 轻微 AI 味 | docs\代码审计4_codeguardian.md | 17496＊ | md | 句式重复:96 / 结构倾向:60 |
| 25 | 轻微 AI 味 | README.md | 11725 | md | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | deliver\IndustrialAnalytics\操作使用说明.md | 4939 | md | 结构倾向:80 / 句式重复:48 |
| 25 | 轻微 AI 味 | 操作使用说明.md | 4939 | md | 结构倾向:80 / 句式重复:48 |
| 23 | 轻微 AI 味 | .zcode\plans\plan-sess_1f3c13c8-8b40-4307-bac8-e29253574476.md | 3111 | md | 句式重复:100 / 结构倾向:40 |
| 22 | 轻微 AI 味 | .zcode\plans\plan-sess_01bcbb9c-aac5-472b-aa30-973c59d3b82d.md | 5402 | md | 句式重复:96 / 结构倾向:40 |
| 19 | 自然表达 | docs\superpowers\plans\2026-08-29-m0-domain-simulation-calculation.md | 4589 | md | 句式重复:96 / 结构倾向:20 |
| 18 | 自然表达 | docs\回归自动化报告_2026-10-03.md | 5942 | md | 句式重复:96 / 结构倾向:20 |
| 15 | 自然表达 | docs\安全与加固说明.md | 2839 | md | 句式重复:100 / 连接词:0 |
| 12 | 自然表达 | docs\对标twin-data-collector分析与复刻路线图.md | 9763 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | docs\ui-prototype\README.md | 1574 | md | 结构倾向:60 / 连接词:0 |
| 9 | 自然表达 | docs\ui-redesign\README.md | 1484 | md | 句式重复:48 / 长度规律:10 |
| 8 | 自然表达 | docs\演示指南.md | 2788 | md | 结构倾向:20 / 句式重复:24 |
| 4 | 自然表达 | .zcode\plans\plan-sess_8e9b4f0f-5247-49d3-a5f8-17505c9a1287.md | 587 | md | 结构倾向:20 / 连接词:0 |

### ZCodeProjects/LitGraph

共 204 篇 · 平均 18.3 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 29 | 轻微 AI 味 | pipeline\runs\chapters\b6c20.txt | 10944 | txt | 句式重复:100 / 结构倾向:60 |
| 29 | 轻微 AI 味 | pipeline\runs\chapters\b7c35.txt | 9249 | txt | 句式重复:100 / 结构倾向:60 |
| 28 | 轻微 AI 味 | pipeline\runs\chapters\b2c8.txt | 9234 | txt | 句式重复:96 / 结构倾向:60 |
| 27 | 轻微 AI 味 | pipeline\runs\chapters\b5c5.txt | 11206 | txt | 句式重复:96 / 结构倾向:60 |
| 27 | 轻微 AI 味 | pipeline\runs\chapters\b6c29.txt | 10502 | txt | 句式重复:96 / 结构倾向:60 |
| 27 | 轻微 AI 味 | pipeline\runs\chapters\b4c14.txt | 9613 | txt | 句式重复:96 / 结构倾向:60 |
| 27 | 轻微 AI 味 | pipeline\runs\chapters\b7c21.txt | 8543 | txt | 句式重复:96 / 结构倾向:60 |
| 27 | 轻微 AI 味 | pipeline\runs\chapters\b7c34.txt | 6756 | txt | 句式重复:96 / 结构倾向:60 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c36.txt | 18004 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c9.txt | 16470 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c30.txt | 15172 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c31.txt | 15003 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c37.txt | 14796 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b4c9.txt | 14649 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c31.txt | 14465 | txt | 句式重复:96 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c22.txt | 13122 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c5.txt | 13095 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c17.txt | 12960 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c6.txt | 12111 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b2c16.txt | 11592 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c19.txt | 11257 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b4c12.txt | 10934 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b6c13.txt | 10892 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c4.txt | 9854 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b6c25.txt | 9555 | txt | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c7.txt | 8694 | txt | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c4.txt | 7048 | txt | 结构倾向:60 / 句式重复:72 |
| 24 | 轻微 AI 味 | .kilo\worktrees\freezing-woolen\哈利波特完整系列.txt | 18408＊ | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | 哈利波特完整系列.txt | 18408＊ | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b5c13.txt | 17526 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b5c6.txt | 13998 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b3c6.txt | 13218 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b5c1.txt | 11361 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b4c21.txt | 11254 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b2c9.txt | 10561 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b6c2.txt | 9814 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b6c3.txt | 8829 | txt | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | pipeline\runs\chapters\b3c13.txt | 8099 | txt | 句式重复:96 / 结构倾向:40 |
| 23 | 轻微 AI 味 | pipeline\runs\chapters\b4c23.txt | 16151 | txt | 结构倾向:60 / 句式重复:72 |
| 23 | 轻微 AI 味 | pipeline\runs\chapters\b5c21.txt | 11839 | txt | 句式重复:100 / 结构倾向:40 |
| 23 | 轻微 AI 味 | pipeline\runs\chapters\b7c12.txt | 10738 | txt | 结构倾向:60 / 句式重复:72 |
| 23 | 轻微 AI 味 | pipeline\runs\chapters\b7c22.txt | 10596 | txt | 结构倾向:60 / 句式重复:72 |
| 23 | 轻微 AI 味 | pipeline\runs\chapters\b2c7.txt | 8330 | txt | 结构倾向:60 / 句式重复:72 |
| 23 | 轻微 AI 味 | pipeline\runs\chapters\b7c27.txt | 4602 | txt | 结构倾向:60 / 句式重复:72 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c26.txt | 15258 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c23.txt | 14711 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c27.txt | 13939 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c15.txt | 13816 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c31.txt | 13569 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c18.txt | 13394 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c26.txt | 13321 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c5.txt | 12827 | txt | 结构倾向:60 / 句式重复:48 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c19.txt | 12808 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c25.txt | 12271 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c4.txt | 11959 | txt | 结构倾向:60 / 句式重复:48 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c10.txt | 11891 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c30.txt | 11367 | txt | 句式重复:100 / 结构倾向:20 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c5.txt | 11309 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c17.txt | 11186 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c18.txt | 11069 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c12.txt | 10720 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c11.txt | 10296 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c15.txt | 10111 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c35.txt | 10107 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c24.txt | 9825 | txt | 句式重复:100 / 结构倾向:20 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c5.txt | 9450 | txt | 结构倾向:60 / 句式重复:48 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c18.txt | 9210 | txt | 句式重复:100 / 结构倾向:20 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c7.txt | 9201 | txt | 结构倾向:60 / 句式重复:48 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c17.txt | 8260 | txt | 结构倾向:60 / 句式重复:48 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c6.txt | 8252 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c3.txt | 7914 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c17.txt | 7520 | txt | 句式重复:100 / 结构倾向:20 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c33.txt | 7247 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c14.txt | 7117 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c3.txt | 6189 | txt | 句式重复:72 / 结构倾向:40 |
| 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c2.txt | 5223 | txt | 句式重复:100 / 结构倾向:20 |
| 20 | 自然表达 | pipeline\runs\chapters\b5c28.txt | 16037 | txt | 句式重复:96 / 结构倾向:20 |
| 20 | 自然表达 | pipeline\runs\chapters\b5c27.txt | 14850 | txt | 句式重复:72 / 结构倾向:40 |
| 20 | 自然表达 | pipeline\runs\chapters\b6c26.txt | 12352 | txt | 句式重复:96 / 结构倾向:20 |
| 20 | 自然表达 | pipeline\runs\chapters\b2c4.txt | 10705 | txt | 句式重复:72 / 结构倾向:40 |
| 20 | 自然表达 | pipeline\runs\chapters\b5c34.txt | 9569 | txt | 句式重复:96 / 结构倾向:20 |
| 20 | 自然表达 | pipeline\runs\chapters\b3c16.txt | 7797 | txt | 句式重复:96 / 结构倾向:20 |
| 20 | 自然表达 | pipeline\runs\chapters\b1c2.txt | 6411 | txt | 句式重复:72 / 结构倾向:40 |
| 20 | 自然表达 | pipeline\runs\chapters\b6c28.txt | 6374 | txt | 句式重复:96 / 结构倾向:20 |
| 20 | 自然表达 | pipeline\runs\chapters\b3c20.txt | 6051 | txt | 句式重复:96 / 结构倾向:20 |
| 20 | 自然表达 | pipeline\runs\chapters\b1c8.txt | 5882 | txt | 句式重复:96 / 结构倾向:20 |
| 19 | 自然表达 | pipeline\runs\chapters\b4c28.txt | 14660 | txt | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | pipeline\runs\chapters\b7c7.txt | 12541 | txt | 句式重复:96 / 结构倾向:20 |
| 19 | 自然表达 | pipeline\runs\chapters\b4c24.txt | 12458 | txt | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | pipeline\runs\chapters\b5c2.txt | 12410 | txt | 句式重复:96 / 结构倾向:20 |
| 19 | 自然表达 | pipeline\runs\chapters\b6c30.txt | 12183 | txt | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | pipeline\runs\chapters\b5c32.txt | 11999 | txt | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | pipeline\runs\chapters\b6c6.txt | 11775 | txt | 结构倾向:60 / 句式重复:48 |
| 19 | 自然表达 | pipeline\runs\chapters\b4c25.txt | 11068 | txt | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | pipeline\runs\chapters\b1c12.txt | 10934 | txt | 句式重复:72 / 结构倾向:40 |
| 19 | 自然表达 | pipeline\runs\chapters\b2c1.txt | 4539 | txt | 句式重复:72 / 结构倾向:40 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c12.txt | 17030 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c38.txt | 16504 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c35.txt | 14818 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c20.txt | 14164 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b1c16.txt | 13358 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b6c7.txt | 13328 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b3c10.txt | 13018 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c36.txt | 12319 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c6.txt | 12308 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c8.txt | 12124 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c26.txt | 11988 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c11.txt | 11917 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b6c9.txt | 11879 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b6c5.txt | 11732 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c16.txt | 11659 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c37.txt | 11657 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b2c17.txt | 11504 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c18.txt | 11259 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b2c12.txt | 11080 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b2c13.txt | 11013 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b2c10.txt | 10728 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c3.txt | 10654 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c32.txt | 10358 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c15.txt | 10258 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c13.txt | 10156 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b3c14.txt | 10035 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b3c9.txt | 9998 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b6c22.txt | 9946 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b3c8.txt | 9910 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b6c21.txt | 9559 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c30.txt | 9472 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b3c12.txt | 9418 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b3c7.txt | 8727 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c29.txt | 8606 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c8.txt | 8493 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b1c10.txt | 8462 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c16.txt | 8368 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c9.txt | 7615 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b7c2.txt | 7313 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b5c36.txt | 7276 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b1c3.txt | 7207 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b1c11.txt | 6830 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c10.txt | 6553 | txt | 句式重复:72 / 结构倾向:20 |
| 17 | 自然表达 | pipeline\runs\chapters\b3c1.txt | 6356 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c3.txt | 6110 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c2.txt | 5378 | txt | 结构倾向:40 / 句式重复:48 |
| 17 | 自然表达 | pipeline\runs\chapters\b4c6.txt | 4883 | txt | 结构倾向:40 / 句式重复:48 |
| 16 | 自然表达 | pipeline\runs\chapters\b5c4.txt | 11473 | txt | 句式重复:72 / 结构倾向:20 |
| 16 | 自然表达 | pipeline\runs\chapters\b6c17.txt | 10877 | txt | 结构倾向:40 / 句式重复:48 |
| 16 | 自然表达 | pipeline\runs\chapters\b7c18.txt | 6090 | txt | 结构倾向:40 / 句式重复:48 |
| 16 | 自然表达 | pipeline\runs\chapters\b4c34.txt | 4862 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b5c14.txt | 15854 | txt | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | pipeline\runs\chapters\b5c29.txt | 13935 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b6c14.txt | 12907 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b5c23.txt | 11999 | txt | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | pipeline\runs\chapters\b4c7.txt | 10843 | txt | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | pipeline\runs\chapters\b6c19.txt | 10459 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b6c11.txt | 10268 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b6c15.txt | 10185 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b3c4.txt | 10051 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b3c22.txt | 9723 | txt | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | pipeline\runs\chapters\b7c17.txt | 9192 | txt | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | pipeline\runs\chapters\b2c15.txt | 9048 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b4c22.txt | 9013 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b3c3.txt | 8547 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b4c13.txt | 8093 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b4c5.txt | 7545 | txt | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | pipeline\runs\chapters\b5c33.txt | 7361 | txt | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | pipeline\runs\chapters\b4c11.txt | 6687 | txt | 结构倾向:40 / 句式重复:48 |
| 13 | 自然表达 | pipeline\runs\chapters\b7c33.txt | 15228 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b5c24.txt | 12941 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b7c15.txt | 12504 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b4c16.txt | 12107 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b2c11.txt | 12056 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b7c24.txt | 12048 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b6c10.txt | 11998 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b7c10.txt | 11565 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b5c19.txt | 10990 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b6c16.txt | 10576 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b1c15.txt | 10247 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b1c9.txt | 10010 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b7c11.txt | 9724 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b6c23.txt | 9501 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b1c1.txt | 8535 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b7c28.txt | 8347 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b6c8.txt | 8193 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b2c14.txt | 7920 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b7c25.txt | 7788 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b4c29.txt | 7758 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b3c2.txt | 7531 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b3c19.txt | 7026 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b1c14.txt | 6722 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b4c4.txt | 6082 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b3c18.txt | 3997 | txt | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | pipeline\runs\chapters\b4c32.txt | 3297 | txt | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | pipeline\runs\chapters\b4c8.txt | 11825 | txt | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | pipeline\runs\chapters\b6c1.txt | 9571 | txt | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | pipeline\runs\chapters\b1c13.txt | 6277 | txt | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | pipeline\runs\chapters\b6c27.txt | 9238 | txt | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | pipeline\runs\chapters\b4c1.txt | 7964 | txt | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | pipeline\runs\chapters\b7c20.txt | 7740 | txt | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | pipeline\runs\chapters\b7c1.txt | 6067 | txt | 句式重复:48 / 结构倾向:20 |
| 6 | 自然表达 | .kilo\worktrees\freezing-woolen\.zcode\plans\plan-sess_e62aa934-e78b-40b8-acae-54522a42d721.md | 931 | md | 结构倾向:20 / 长度规律:10 |
| 6 | 自然表达 | .zcode\plans\plan-sess_e62aa934-e78b-40b8-acae-54522a42d721.md | 931 | md | 结构倾向:20 / 长度规律:10 |
| 5 | 自然表达 | pipeline\.pytest_cache\README.md | 259 | md | 长度规律:30 / 连接词:0 |
| 5 | 自然表达 | pipeline\litgraph.egg-info\requires.txt | 69 | txt | 长度规律:32 / 连接词:0 |
| 0 | 自然表达 | .kilo\worktrees\freezing-woolen\web\README.md | 1117 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | web\README.md | 1117 | md | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/mw-concept-video-repo

共 3 篇 · 平均 14.3 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 20 | 自然表达 | examples\introvert\文档\视频文稿.md | 2435 | md | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | examples\introvert\文档\调研.md | 3667 | md | 句式重复:72 / 结构倾向:20 |
| 8 | 自然表达 | references\visuals.md | 1977 | md | 结构倾向:40 / 连接词:0 |

### ZCodeProjects/OpenSCADA

共 38 篇 · 平均 15.2 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 29 | 轻微 AI 味 | docs\部署运维手册.md | 15200 | md | 句式重复:100 / 结构倾向:60 |
| 29 | 轻微 AI 味 | README.md | 6355 | md | 句式重复:100 / 结构倾向:60 |
| 28 | 轻微 AI 味 | docs\代码审计报告 2026-09-07.md | 3179 | md | 句式重复:100 / 结构倾向:60 |
| 25 | 轻微 AI 味 | AGENTS.md | 17927＊ | md | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | docs\审计报告 2026-09-29-CodeGuardian.md | 17666＊ | md | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | docs\开发文档 V1.0.md | 17204＊ | md | 句式重复:100 / 结构倾向:40 |
| 25 | 轻微 AI 味 | docs\功能使用指南.md | 12139 | md | 结构倾向:80 / 句式重复:48 |
| 25 | 轻微 AI 味 | docs\superpowers\plans\2026-09-07-audit-remediation.md | 9190 | md | 结构倾向:80 / 句式重复:48 |
| 22 | 轻微 AI 味 | docs\TDD V1.0.md | 8304 | md | 句式重复:100 / 结构倾向:20 |
| 22 | 轻微 AI 味 | docs\superpowers\plans\2026-09-10-m5-1-views-hardening.md | 5528 | md | 结构倾向:80 / 句式重复:24 |
| 19 | 自然表达 | docs\superpowers\plans\2026-09-26-m5-5-user-roles.md | 4229 | md | 句式重复:72 / 结构倾向:40 |
| 17 | 自然表达 | docs\superpowers\plans\2026-09-26-m5-7-security.md | 2419 | md | 结构倾向:40 / 句式重复:48 |
| 16 | 自然表达 | docs\性能基线-M6.4.md | 7556 | md | 句式重复:72 / 结构倾向:20 |
| 16 | 自然表达 | docs\superpowers\plans\2026-09-24-m5-2-editor.md | 4275 | md | 结构倾向:60 / 句式重复:24 |
| 16 | 自然表达 | bench\README.md | 4131 | md | 句式重复:72 / 结构倾向:20 |
| 15 | 自然表达 | docs\superpowers\plans\2026-09-26-m5-6-editor-minor.md | 2910 | md | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | docs\superpowers\plans\2026-09-27-m6-1-email-report.md | 2134 | md | 结构倾向:40 / 句式重复:48 |
| 12 | 自然表达 | docs\superpowers\plans\2026-09-09-m3-3-opcua-config.md | 7180 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\superpowers\plans\2026-09-09-m3-2-mqtt.md | 5342 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\superpowers\plans\2026-09-25-m5-4-config-loop.md | 4364 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\superpowers\plans\2026-09-07-m2-4-views.md | 4178 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\superpowers\plans\2026-09-07-m3-1-datasource-modbus.md | 3374 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | .zcode\plans\plan-sess_c625e4cc-9c39-4357-b776-f136a0f2075a.md | 2675 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\superpowers\plans\2026-10-17-m9-s7-protocol.md | 1955 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\superpowers\plans\2026-10-15-m8-theme-controls.md | 1820 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\superpowers\plans\2026-09-27-m6-2-docker.md | 1790 | md | 结构倾向:40 / 句式重复:24 |
| 11 | 自然表达 | docs\superpowers\plans\2026-09-07-phase2-cleanup.md | 5756 | md | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | docs\实测报告-M6.3-ModbusTCP.md | 1421 | md | 结构倾向:40 / 抽象表达:18 |
| 11 | 自然表达 | docs\superpowers\plans\2026-09-27-m6-3-device-test.md | 704 | md | 结构倾向:40 / 抽象表达:15 |
| 10 | 自然表达 | docs\superpowers\plans\2026-09-10-m4-hardening.md | 4679 | md | 结构倾向:40 / 长度规律:10 |
| 10 | 自然表达 | docs\superpowers\plans\2026-09-25-m5-3-editor-advanced.md | 4374 | md | 结构倾向:40 / 长度规律:10 |
| 9 | 自然表达 | docs\superpowers\plans\2026-09-27-m6-0-cleanup.md | 1905 | md | 结构倾向:40 / 抽象表达:8 |
| 9 | 自然表达 | docs\superpowers\plans\2026-10-15-m7-alarm-history-db.md | 1478 | md | 结构倾向:40 / 抽象表达:5 |
| 9 | 自然表达 | docs\superpowers\plans\2026-09-28-m6-5-point-table.md | 1049 | md | 结构倾向:40 / 抽象表达:5 |
| 8 | 自然表达 | docs\superpowers\plans\2026-09-27-m5-8-notify-report.md | 2888 | md | 结构倾向:40 / 连接词:0 |
| 8 | 自然表达 | .zcode\plans\plan-sess_77cc8556-dc1d-45fa-b4ec-d7ade85e2c72.md | 1456 | md | 结构倾向:40 / 连接词:0 |
| 4 | 自然表达 | docs\superpowers\plans\2026-09-28-m6-4-perf.md | 957 | md | 结构倾向:20 / 连接词:0 |
| 0 | 自然表达 | client\README.md | 1154 | md | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/StrongholdClash

共 8 篇 · 平均 17 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 27 | 轻微 AI 味 | 开发路线图.md | 5085 | md | 结构倾向:80 / 句式重复:72 |
| 26 | 轻微 AI 味 | README.md | 1436 | md | 句式重复:96 / 结构倾向:40 |
| 24 | 轻微 AI 味 | 数值配置表.md | 16300＊ | md | 结构倾向:60 / 句式重复:72 |
| 16 | 自然表达 | .zcode\plans\plan-sess_a9c46862-7e59-42d6-acf2-9d7ff56dc7a6.md | 2300 | md | 结构倾向:60 / 句式重复:24 |
| 12 | 自然表达 | Gate1记录表.md | 3792 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | AGENTS.md | 2661 | md | 结构倾向:40 / 句式重复:24 |
| 11 | 自然表达 | Gate2记录表.md | 3376 | md | 句式重复:48 / 结构倾向:20 |
| 8 | 自然表达 | .zcode\plans\plan-sess_78547812-9cc0-4bd4-8af1-ad8e5a004534.md | 1498 | md | 结构倾向:20 / 句式重复:24 |

### ZCodeProjects/Survival

共 3 篇 · 平均 12 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 16 | 自然表达 | prototype\README.md | 2756 | md | 结构倾向:80 / 抽象表达:3 |
| 12 | 自然表达 | .zcode\plans\plan-session_e18ee1e1fac02d15e52d7086c3973135.md | 1171 | md | 结构倾向:40 / 句式重复:24 |
| 8 | 自然表达 | CONTEXT.md | 1325 | md | 结构倾向:20 / 句式重复:24 |

### ZCodeProjects/SWEMap

共 17 篇 · 平均 18.2 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 29 | 轻微 AI 味 | README.md | 4698 | md | 句式重复:100 / 结构倾向:60 |
| 28 | 轻微 AI 味 | docs\phase-plan.md | 9541 | md | 句式重复:96 / 结构倾向:60 |
| 26 | 轻微 AI 味 | final\RELEASE-NOTES.md | 3719 | md | 结构倾向:80 / 句式重复:48 |
| 25 | 轻微 AI 味 | research\04-wechat-game-analysis.md | 3839 | md | 结构倾向:80 / 句式重复:48 |
| 24 | 轻微 AI 味 | research\05-h5-analysis.md | 3700 | md | 结构倾向:80 / 句式重复:48 |
| 24 | 轻微 AI 味 | HANDOFF.md | 3561 | md | 句式重复:100 / 结构倾向:40 |
| 21 | 轻微 AI 味 | research\03-wechat-miniapp-analysis.md | 5226 | md | 句式重复:72 / 结构倾向:40 |
| 20 | 自然表达 | research\02-web-project-analysis.md | 6256 | md | 句式重复:72 / 结构倾向:40 |
| 18 | 自然表达 | research\01-project-database.md | 5392 | md | 句式重复:100 / 长度规律:22 |
| 18 | 自然表达 | research\00-summary.md | 2500 | md | 结构倾向:40 / 句式重复:48 |
| 16 | 自然表达 | .zcode\plans\plan-sess_d18ceb03-2371-4dbc-b4ae-bfbdf9f4bbbc.md | 1527 | md | 结构倾向:40 / 句式重复:48 |
| 14 | 自然表达 | docs\phase8-qa-report.md | 3408 | md | 句式重复:72 / 抽象表达:11 |
| 13 | 自然表达 | content\schema.md | 5765 | md | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | research\06-stack-combinations.md | 5657 | md | 句式重复:48 / 结构倾向:20 |
| 9 | 自然表达 | .zcode\plans\plan-sess_b44d7ccd-5ba6-45bc-9101-a2f94d7b29f6.md | 1003 | md | 结构倾向:40 / 抽象表达:5 |
| 6 | 自然表达 | docs\phase3-batch2-review.md | 1865 | md | 结构倾向:20 / 抽象表达:14 |
| 5 | 自然表达 | docs\phase3-batch1-review.md | 1547 | md | 结构倾向:20 / 抽象表达:7 |

### ZCodeProjects/tab-recorder

共 25 篇 · 平均 9.4 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 28 | 轻微 AI 味 | AGENTS.md | 18160＊ | md | 句式重复:96 / 结构倾向:60 |
| 28 | 轻微 AI 味 | docs\TDD.md | 17221＊ | md | 句式重复:96 / 结构倾向:60 |
| 25 | 轻微 AI 味 | docs\PRD.md | 8567 | md | 结构倾向:80 / 句式重复:48 |
| 25 | 轻微 AI 味 | legacy-v1\README.md | 4894 | md | 结构倾向:60 / 句式重复:72 |
| 21 | 轻微 AI 味 | legacy-v1\AGENTS.md | 6252 | md | 结构倾向:60 / 句式重复:48 |
| 12 | 自然表达 | .zcode\plans\plan-sess_95d80701-4947-4064-aa89-5050a7bed056.md | 1784 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | .diag-pause-regress-out.txt | 1088 | txt | 句式重复:72 / 长度规律:10 |
| 11 | 自然表达 | .diag-bili-r3.txt | 858 | txt | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | .diag-v2813-out.txt | 623 | txt | 句式重复:72 / 连接词:0 |
| 10 | 自然表达 | README.md | 1172 | md | 结构倾向:40 / 抽象表达:11 |
| 9 | 自然表达 | .diag-bili-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\main\assets\res\GlossaryTemplate.txt | 57 | txt | 长度规律:30 / 结构倾向:20 |
| 9 | 自然表达 | .diag-bili-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\side-panel\assets\res\GlossaryTemplate.txt | 57 | txt | 长度规律:30 / 结构倾向:20 |
| 9 | 自然表达 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\main\assets\res\GlossaryTemplate.txt | 57 | txt | 长度规律:30 / 结构倾向:20 |
| 9 | 自然表达 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\side-panel\assets\res\GlossaryTemplate.txt | 57 | txt | 长度规律:30 / 结构倾向:20 |
| 8 | 自然表达 | legacy-v1\docs\luffycity-recon.md | 1111 | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | .diag-bili-r4.txt | 812 | txt | 结构倾向:20 / 句式重复:24 |
| 0 | 自然表达 | .diag-regression-out.txt | 2479 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-v289-out.txt | 1443 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-v288-out.txt | 1091 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-v287-out.txt | 983 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-bili-profile\Default\Extensions\iikmkjmpaadaobahmlepeloendndfphd\5.5.1_0\vendor\saveas\LICENSE.md | 908 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-profile\Default\Extensions\iikmkjmpaadaobahmlepeloendndfphd\5.5.1_0\vendor\saveas\LICENSE.md | 908 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-v2812b-out.txt | 872 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-v2810-out.txt | 41 | txt | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | .diag-v2812-out.txt | 11 | txt | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/Up 1000

共 9 篇 · 平均 8.9 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 19 | 自然表达 | AGENTS.md | 6256 | md | 结构倾向:60 / 句式重复:48 |
| 13 | 自然表达 | docs\上架清单.md | 2154 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | docs\HANDOFF.md | 6470 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | .zcode\plans\plan-sess_1041126c-4dc7-406b-831b-ad57395267cb.md | 2277 | md | 结构倾向:40 / 句式重复:24 |
| 12 | 自然表达 | design\skins-生成规格.md | 1419 | md | 句式重复:72 / 长度规律:10 |
| 8 | 自然表达 | .zcode\plans\plan-session_77432c5a98711745f503ec6e6e9b8c8c.md | 1879 | md | 结构倾向:40 / 连接词:0 |
| 4 | 自然表达 | .zwork\runs\3543826e\0-研究员.md | 1164 | md | 结构倾向:20 / 连接词:0 |
| 0 | 自然表达 | dist\assets\README.md | 495 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | public\assets\README.md | 495 | md | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/wuling-clash

共 20 篇 · 平均 16.1 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 29 | 轻微 AI 味 | docs\AI生图操作手册.md | 17477＊ | md | 句式重复:100 / 结构倾向:60 |
| 27 | 轻微 AI 味 | docs\UI替换指南.md | 17024＊ | md | 句式重复:100 / 结构倾向:60 |
| 27 | 轻微 AI 味 | README.md | 2547 | md | 句式重复:96 / 结构倾向:60 |
| 25 | 轻微 AI 味 | docs\技术方案.md | 11904 | md | 结构倾向:60 / 句式重复:72 |
| 25 | 轻微 AI 味 | docs\superpowers\plans\2026-09-14-project-scaffold.md | 8166 | md | 句式重复:100 / 结构倾向:40 |
| 23 | 轻微 AI 味 | docs\审计报告.md | 9609 | md | 结构倾向:60 / 句式重复:72 |
| 21 | 轻微 AI 味 | AGENT.md | 7380 | md | 句式重复:100 / 结构倾向:20 |
| 20 | 自然表达 | docs\审计报告-2026-09-30.md | 10831 | md | 句式重复:96 / 结构倾向:20 |
| 19 | 自然表达 | docs\美术核查报告-2026-11-06.md | 3456 | md | 结构倾向:60 / 句式重复:48 |
| 17 | 自然表达 | TROUBLESHOOTING.md | 12126 | md | 结构倾向:40 / 句式重复:48 |
| 15 | 自然表达 | docs\换机指南.md | 2825 | md | 结构倾向:40 / 句式重复:48 |
| 13 | 自然表达 | docs\换机交接-2026-09-21.md | 2493 | md | 句式重复:48 / 结构倾向:20 |
| 13 | 自然表达 | docs\agents\issue-tracker.md | 478 | md | 结构倾向:40 / 长度规律:36 |
| 12 | 自然表达 | docs\superpowers\plans\2026-09-14-m1-vertical-slice.md | 6041 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | .zcode\plans\plan-sess_dd7be221-b4b8-4ebe-9eed-a291a889d5b2.md | 1407 | md | 结构倾向:40 / 句式重复:24 |
| 10 | 自然表达 | docs\送审清单.md | 2006 | md | 结构倾向:40 / 长度规律:10 |
| 8 | 自然表达 | .zcode\plans\plan-sess_c8077d9f-de1a-4aeb-ac34-9ef3aeec913d.md | 1963 | md | 结构倾向:20 / 句式重复:24 |
| 4 | 自然表达 | UI\09_二版美术\00_style_reference\生成记录.md | 1323 | md | 句式重复:24 / 连接词:0 |
| 2 | 自然表达 | UI\01_全屏页面_SVG\README.md | 722 | md | 长度规律:10 / 连接词:0 |
| 0 | 自然表达 | assets\fonts\README.md | 509 | md | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/wuling-clash_UI设计

共 2 篇 · 平均 10 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 12 | 自然表达 | 00_规范与清单\制作规范与尺寸依据.md | 1087 | md | 结构倾向:40 / 句式重复:24 |
| 8 | 自然表达 | 99_不合格旧稿_勿用于开发\00_规范与清单\资产清单与尺寸规范.md | 1052 | md | 结构倾向:40 / 连接词:0 |

### ZCodeProjects/ZiVerse

共 29 篇 · 平均 8.6 分

| 总分 | 等级 | 文件 | 字符数 | 类型 | 突出维度 |
|---:|---|---|---:|---|---|
| 26 | 轻微 AI 味 | docs\挑战题库指南.md | 6106 | md | 句式重复:96 / 结构倾向:60 |
| 23 | 轻微 AI 味 | docs\开发路线图.md | 5994 | md | 句式重复:100 / 结构倾向:40 |
| 22 | 轻微 AI 味 | scripts\output\dedupe-report.md | 16803＊ | md | 句式重复:100 / 结构倾向:20 |
| 21 | 轻微 AI 味 | .zcode\plans\plan-sess_24b7d7cb-e89a-4b36-9be1-ade0d69e6d35.md | 3969 | md | 结构倾向:60 / 句式重复:48 |
| 18 | 自然表达 | docs\未来功能规划.md | 84 | md | 长度规律:66 / 结构倾向:40 |
| 16 | 自然表达 | docs\开发调试指南.md | 7432 | md | 句式重复:72 / 结构倾向:20 |
| 16 | 自然表达 | .zcode\plans\plan-sess_07f4aeb9-41c7-41cc-8e66-e3e22e647443.md | 3899 | md | 结构倾向:60 / 句式重复:24 |
| 12 | 自然表达 | data\chinese-poetry\五代诗词\huajianji\README.md | 520 | md | 句式重复:48 / 结构倾向:20 |
| 12 | 自然表达 | data\chinese-poetry\诗经\README.md | 405 | md | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | scripts\data\challenge-gen\sources\README.md | 2317 | md | 句式重复:48 / 结构倾向:20 |
| 11 | 自然表达 | data\chinese-dictionary\character\README.md | 495 | md | 句式重复:72 / 连接词:0 |
| 9 | 自然表达 | data\chinese-poetry\水墨唐诗\README.md | 284 | md | 句式重复:48 / 长度规律:11 |
| 8 | 自然表达 | scripts\output\challenge-review.md | 17694＊ | md | 结构倾向:20 / 句式重复:24 |
| 8 | 自然表达 | .zcode\plans\plan-sess_37477501-a45e-492f-83c6-21c8150e3dbb.md | 2094 | md | 结构倾向:40 / 抽象表达:3 |
| 7 | 自然表达 | data\chinese-poetry\README.md | 5691 | md | 句式重复:48 / 连接词:0 |
| 6 | 自然表达 | .zcode\plans\plan-sess_83f7bdc2-1684-4b9c-9935-e8d2f40f85bb.md | 1600 | md | 结构倾向:20 / 长度规律:10 |
| 4 | 自然表达 | docs\BGM曲目授权.md | 1277 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | .zcode\plans\plan-sess_95a4812f-fcce-4825-bfdc-2725f6ceba0e.md | 737 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | design\prototypes\README.md | 563 | md | 结构倾向:20 / 连接词:0 |
| 4 | 自然表达 | data\chinese-poetry\纳兰性德\README.md | 451 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | data\chinese-poetry\四书五经\README.md | 320 | md | 句式重复:24 / 连接词:0 |
| 4 | 自然表达 | data\chinese-xinhua\scripts\README.md | 225 | md | 结构倾向:20 / 长度规律:1 |
| 0 | 自然表达 | docs\个人主体合规说明.md | 1625 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | data\idiom-database\README.md | 1047 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | data\chinese-poetry\rank\README.md | 782 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | data\chinese-poetry\strains\README.md | 489 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | data\chinese-poetry\幽梦影\README.md | 226 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | data\chinese-dictionary\idiom\README.md | 140 | md | 连接词:0 / 开头结尾:0 |
| 0 | 自然表达 | data\chinese-dictionary\word\README.md | 137 | md | 连接词:0 / 开头结尾:0 |

> ＊ 表示全文超过 2 万字，仅对前 2 万字评分。

## 五、程序生成类与数据/词表类文件汇总（已打分，仅供参考）

以下文件多为软件安装盘说明、Python 依赖元数据、编译产物、设备日志、词库导出、ID 清单等，并非人类写作的散文文档，分数受行结构/词典特征影响较大，无实际文风意义，仅按要求一并列出（全量见 CSV 明细）。

| 类别｜来源 | 数量 | 平均分 |
|---|---:|---:|
| 程序生成类｜软件安装盘目录 | 525 | 14.1 |
| 数据/词表类｜短行清单/词表类内容，非散文文档 | 333 | 17.4 |
| 程序生成类｜游戏数据目录 | 315 | 12.3 |
| 程序生成类｜Next.js 构建产物 | 152 | 2.6 |
| 程序生成类｜软件安装盘目录；正文不足 300 字，结果仅供参考 | 139 | 5.7 |
| 程序生成类｜Python 依赖元数据；正文不足 300 字，结果仅供参考 | 130 | 0.6 |
| 程序生成类｜游戏数据目录；GB18030 编码 | 114 | 16 |
| 程序生成类｜Python 依赖元数据 | 105 | 12.5 |
| 程序生成类｜游戏数据目录；正文不足 300 字，结果仅供参考 | 84 | 3.7 |
| 程序生成类｜游戏数据目录；GB18030 编码；正文不足 300 字，结果仅供参考 | 64 | 10.5 |
| 程序生成类｜编译构建产物 | 63 | 26.8 |
| 程序生成类｜无中文的代码/日志/数据类文本 | 57 | 13.5 |
| 程序生成类｜程序自带说明/日志；正文不足 300 字，结果仅供参考 | 19 | 2.8 |
| 程序生成类｜程序自带说明/日志 | 18 | 15.3 |
| 程序生成类｜软件安装盘目录；GB18030 编码；正文不足 300 字，结果仅供参考 | 17 | 3.4 |
| 程序生成类｜软件安装盘目录；GB18030 编码 | 17 | 6.8 |
| 程序生成类｜无中文的代码/日志/数据类文本；GB18030 编码 | 11 | 14 |
| 程序生成类｜软件安装目录；GB18030 编码；正文不足 300 字，结果仅供参考 | 6 | 0 |
| 程序生成类｜软件安装目录；正文不足 300 字，结果仅供参考 | 6 | 2.7 |
| 程序生成类｜程序自带说明/日志；GB18030 编码 | 6 | 12.7 |
| 程序生成类｜软件/SDK 自带文件 | 4 | 7.5 |
| 程序生成类｜软件/SDK 自带文件；GB18030 编码 | 3 | 5 |
| 数据/词表类｜短行清单/词表类内容，非散文文档；GB18030 编码 | 2 | 20 |
| 程序生成类｜软件安装目录 | 2 | 30 |
| 程序生成类｜软件/SDK 自带文件；GB18030 编码；正文不足 300 字，结果仅供参考 | 2 | 0 |
| 程序生成类｜设备描述文件（程序生成） | 2 | 0 |
| 程序生成类｜无中文的代码/日志/数据类文本；正文不足 300 字，结果仅供参考 | 1 | 0 |
| 程序生成类｜软件/SDK 自带文件；正文不足 300 字，结果仅供参考 | 1 | 0 |
| 程序生成类｜程序自带说明/日志；GB18030 编码；正文不足 300 字，结果仅供参考 | 1 | 18 |
| 程序生成类｜无中文的代码/日志/数据类文本；GB18030 编码；正文不足 300 字，结果仅供参考 | 1 | 0 |
| 程序生成类｜设备描述文件（程序生成）；GB18030 编码 | 1 | 18 |
| **合计** | **2201** | **11.7** |

## 六、无法读取清单

| 文件 | 原因 |
|---|---|
| E:\BaiduNetdiskDownload\OMC Standard\Setup\15\AutonomousOperation V1.00.00.00-20230915-M-57.txt | 空文件/无正文文本 |
| E:\BaiduNetdiskDownload\RSNetworx for DeviceNet V11.00\RSLinx\Redist\RSLinx\ENU\Redist\USBCIP\tempStdErr.txt | 空文件/无正文文本 |
| E:\PyCodes\Reader\db\users_db.txt | 空文件/无正文文本 |
| E:\PyCodes\Reader\log\log.txt | 空文件/无正文文本 |
| E:\PyCrawler\爬虫VIP课程八期直播内容\2022_12_30_day02_python基础回顾_下\代码\02_python基础内容回顾_下\xxx\xxx\xxxx.txt | 空文件/无正文文本 |
| E:\Studying\Python\Help\1.Anaconda、jupyter 、pycharm使用教程\~$专用-Ubuntu虚拟机的安装6.0.docx | Word 临时锁文件（非正式文档） |
| E:\Studying\Python\Help\1.Anaconda、jupyter 、pycharm使用教程\~$专用-Windows下安装Anaconda和PyCharm.docx | Word 临时锁文件（非正式文档） |
| E:\Studying\Python\Help\1.Anaconda、jupyter 、pycharm使用教程\~$专用-关于git和Pycharm同步的方法.docx | Word 临时锁文件（非正式文档） |
| E:\ZCodeProjects\Control Atlas\src\ControlAtlas.Application\obj\Debug\net10.0\ControlAtlas.Application.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\src\ControlAtlas.Desktop\obj\Debug\net10.0-windows\ControlAtlas.Desktop.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\src\ControlAtlas.DrawingEngine\obj\Debug\net10.0\ControlAtlas.DrawingEngine.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\src\ControlAtlas.HardwareLibrary\obj\Debug\net10.0\ControlAtlas.HardwareLibrary.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\src\ControlAtlas.Infrastructure\obj\Debug\net10.0\ControlAtlas.Infrastructure.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\src\ControlAtlas.RuleEngine\obj\Debug\net10.0\ControlAtlas.RuleEngine.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\src\ControlAtlas.TemplateEngine\obj\Debug\net10.0\ControlAtlas.TemplateEngine.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\tests\ControlAtlas.Domain.Tests\obj\Debug\net10.0\ControlAtlas.Domain.Tests.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\tests\ControlAtlas.DrawingEngine.Tests\obj\Debug\net10.0\ControlAtlas.DrawingEngine.Tests.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\tests\ControlAtlas.IntegrationTests\obj\Debug\net10.0\ControlAtlas.IntegrationTests.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\Control Atlas\tests\ControlAtlas.RuleEngine.Tests\obj\Debug\net10.0\ControlAtlas.RuleEngine.Tests.csproj.FileListAbsolute.txt | 空文件/无正文文本 |
| E:\ZCodeProjects\LitGraph\pipeline\litgraph.egg-info\dependency_links.txt | 空文件/无正文文本 |
| E:\迅雷下载\InPlant SCADA V7.50.00.02\InPlant SCADA V7.50.00.02-251103-M.txt | 空文件/无正文文本 |
| E:\迅雷下载\InPlant SCADA V7.50.00.03\InPlant SCADA V7.50.00.03-251202-M.txt | 空文件/无正文文本 |
| D:\项目资料\IRAN_SALCO\其他厂家资料\威海正大天车加料\下载密码WHZDTYK.txt | 空文件/无正文文本 |
| D:\项目资料\云南索通\焙烧一车间\20260727焙烧176脱硝\20260727焙烧176脱硝\PRT\dummy.txt | 空文件/无正文文本 |
| D:\项目资料\包头神华0717_0748\0717\wincproj\polyethylene0717\PRT\dummy.txt | 空文件/无正文文本 |
| D:\项目资料\包头神华0717_0748\0717\YDBs\24909\deleted.txt | 空文件/无正文文本 |
| D:\项目资料\包头神华0717_0748\0748\Global\s7lst\langexch.txt | 空文件/无正文文本 |
| D:\项目资料\包头神华0717_0748\polypropylene0748\PRT\dummy.txt | 空文件/无正文文本 |
| D:\项目资料\南山组装\中频炉\怡力熔炼炉\db\syscfg.txt | 空文件/无正文文本 |
| D:\项目资料\嘉峪关索通盛源炭材料\原料库\工程联络单\山东科华定量给料机问题.docx | 0 字节空文件 |
| D:\项目资料\索通临邑齐力\动力控制区\煅烧脱硫\STTL_HMI\PRT\dummy.txt | 空文件/无正文文本 |
| D:\项目资料\索通临邑齐力\动力控制区\煅烧脱硫\STTL_HMI\yg1105\PRT\dummy.txt | 空文件/无正文文本 |

## 七、评分口径与方法说明

### 六维度与权重（S = Σ 权重×维度分，0–100）

| 维度 | 权重 | 说明 |
|---|---:|---|
| 模板化连接词 | 0.2 | 「首先/其次/与此同时/综上所述」等模板化连接词密度 |
| 套路化开头与结尾 | 0.15 | 「在当今…时代」「随着…的发展」「拭目以待」等套路开场与收尾 |
| 句式重复程度 | 0.15 | 句式模具超配额、连续同构开头、相邻句雷同 |
| 句子长度规律性 | 0.15 | 句长变异系数过低（长度过于整齐） |
| 抽象表达密度 | 0.15 | 「赋能/抓手/底层逻辑/深度融合」等抽象黑话密度 |
| 结构化表达倾向 | 0.2 | 序数三件套、骑墙三件套、分点行占比等结构化信号 |

### 等级判定

| 等级 | 分数区间 |
|---|---|
| 自然表达 | 0–20 |
| 轻微 AI 味 | 21–40 |
| 中度 AI 味 | 41–60 |
| 浓厚 AI 味 | 61–80 |
| 重度 AI 味 | 81–100 |

### 处理规则

1. **截断采样**：每篇取前 20000 字符参与评分（与网页版输入上限一致），超长文档已在明细标注。
2. **docx**：仅提取 `word/document.xml` 正文文本（表格文字计入，页眉页脚不计）；图片型 docx 提取出的正文可能很短，不足 300 字者标注「仅供参考」。
3. **编码**：txt/md 先按 UTF-8 严格解码，失败回退 GB18030，仍失败标记「无法读取」。
4. **markdown**：按原始文本评分（与「粘贴进网页版」的口径一致），未剥离 Markdown 语法。
5. **分组**：路径/文件名命中安装盘、依赖元数据、日志、构建产物等模式，或 txt 内容几乎不含中文（代码/数据特征）的归入「程序生成类」；行结构呈短行清单/词表特征（如词库导出、ID 清单）的归入「数据/词表类」；其余归入「人工文档」。
6. **解读提示**：技术协议、招标规格书等工程文档本身惯用「首先/一方面/分点罗列」等结构化表达，得分中等偏高属工具检测目标所致，不必然代表 AI 代写；建议结合 Top 命中词人工复核高分文档。

---
*（由 AI 味检测器批量脚本生成 · 本地运行 · 不上传文本）*