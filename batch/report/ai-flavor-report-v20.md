# AI 味检测报告 V2 —— E:\ 与 D:\项目资料 文档批量评分

- 生成时间：2026/11/14 00:30:19
- 评分引擎：AI 味检测器 **v2.0**（八维度规则引擎：6 个重构维度 + 2 个统计维度；权重与量程由 58 篇校准集拟合，验收：AI/人写分离度 44 分、AUC 0.94、人写误报 7%）
- 相对 v1 的关键修复：预处理剥离表格/代码/标题行（语言维度只对散文计分）；工程 AI 腔词库补齐；新增表达多样性/虚化限定统计维度；反向降权通道（具体数据、口语词、第一人称抵扣分数）；语域识别（工程/公文/散文/对话/英文）分档豁免
- 扫描范围：E:\、D:\项目资料（仅 .docx / .md / .txt，其余格式按约定跳过）
- 评分口径：每篇取前 20000 字（与网页版单次输入上限一致）；超长者已在明细中标注「截断」

> 免责声明：本工具通过预设文本规则分析语言风格，仅供参考。AI 味指数不代表文本由 AI 生成的概率，不能作为判断文章作者身份的依据。规范化文体（工程协议、公文、说明书）天然偏「结构化」，已通过语域豁免与反向降权抑制误伤，但 41–55 分区间的工程文档仍建议人工复核后再下结论。

## 一、总览

| 指标 | 数量 |
|---|---:|
| 发现文档总数 | 2983 |
| 成功打分 | 2951 |
| 其中：人工文档 | 760 |
| 其中：程序生成类（安装盘/依赖元数据/日志/构建产物等） | 1870 |
| 其中：数据/词表类（词库导出、ID 清单、数据表等） | 321 |
| 无法读取 | 32 |

| 位置 | 文档数 | 成功 | 人工文档 v2 均分 | 同口径 v1 均分 | 程序生成类 v2 均分 |
|---|---:|---:|---:|---:|---:|
| E盘 | 2703 | 2681 | 32 | 14 | 20.1 |
| D盘 | 280 | 270 | 15.4 | 8.4 | 15.7 |

> v1/v2 对比（755 篇可对比的人工文档）：v2 均分 29.3 vs v1 均分 13.1；显著上调(≥15分) 455 篇，显著下调 30 篇，基本持平 270 篇。

## 二、AI 味等级分布

| 等级 | 分数区间 | 人工文档 | 占比 | 程序生成类 | 数据/词表类 |
|---|---|---:|---:|---:|---:|
| **自然表达** | 0–20 | 220 | 29% | 1448 | 113 |
| **轻微 AI 味** | 21–40 | 354 | 47% | 623 | 127 |
| **中度 AI 味** | 41–60 | 179 | 24% | 872 | 81 |
| **浓厚 AI 味** | 61–80 | 7 | 1% | 8 | 0 |
| **重度 AI 味** | 81–100 | 0 | 0% | 0 | 0 |

## 二·补、人工文档语域分布

| 语域 | 篇数 | 平均分 | 中度以上占比 |
|---|---:|---:|---:|
| 工程 | 142 | 37.7 | 46% |
| 散文 | 464 | 30.4 | 18% |
| 对话 | 1 | 40 | 0% |
| 英文 | 153 | 18.2 | 23% |

> 工程体与公文体已启用豁免与反向降权；其分数高于散文体属正常现象（结构化模板是真实存在的文体特征）。

## 三、人工文档 · AI 味排行 Top 50

按总分降序（仅人工文档且正文 ≥500 字；超短文档密度类维度虚高，不参与排行，全量见分组清单与 CSV）。

| # | 总分 | v1 | 等级 | 文档 | 语域 | 字符数 | 突出维度 | 典型命中 |
|---:|---:|---:|---|---|---|---:|---|---|
| 1 | **80** | 10 | 浓厚 AI 味 | README.md | 工程 | 1172 | 抽象表达:100 / 长度规律:78 | 里程碑、里程碑 |
| 2 | **71** | 20 | 浓厚 AI 味 | use-cases.md | 散文 | 1817 | 抽象表达:96 / 长度规律:100 | 数智化、助力、助力 |
| 3 | **69** | 13 | 浓厚 AI 味 | README.md | 散文 | 680 | 长度规律:100 / 抽象表达:85 | 幂等、幂等 |
| 4 | **68** | 14 | 浓厚 AI 味 | 公司简介.docx | 散文 | 1037 | 抽象表达:100 / 长度规律:51 | 同时、同时、助力 |
| 5 | **67** | 26 | 浓厚 AI 味 | README.md | 工程 | 1436 | 抽象表达:100 / 长度规律:61 | 闭环、链路 |
| 6 | **61** | 20 | 浓厚 AI 味 | 视频文稿.md | 工程 | 2435 | 长度规律:100 / 表达多样性:55 |  |
| 7 | **61** | 11 | 浓厚 AI 味 | 实测报告-M6.3-ModbusTCP.md | 工程 | 1421 | 抽象表达:100 / 表达多样性:58 | 再次、链路、链路 |
| 8 | **60** | 14 | 中度 AI 味 | phase8-qa-report.md | 工程 | 3408 | 抽象表达:100 / 表达多样性:66 | 同时、链路、链路 |
| 9 | **59** | 31 | 中度 AI 味 | 03-开发计划.md | 工程 | 9146 | 抽象表达:100 / 表达多样性:58 | 最后、最后、最后 |
| 10 | **58** | 9 | 中度 AI 味 | 2026-09-27-m6-0-cleanup.md | 散文 | 1905 | 抽象表达:100 / 表达多样性:51 | 对齐、对齐、明确 |
| 11 | **58** | 11 | 中度 AI 味 | 2026-09-27-m6-3-device-test.md | 散文 | 704 | 抽象表达:100 / 表达多样性:55 | 最后、链路、链路 |
| 12 | **58** | 5 | 中度 AI 味 | 5.保证交货期的措施.docx | 散文 | 577 | 抽象表达:100 / 表达多样性:30 | 确保、确保、确保 |
| 13 | **57** | 26 | 中度 AI 味 | 任务拆解-v2.0.md | 工程 | 5097 | 抽象表达:100 / 表达多样性:48 | 闭环、闭环、对齐 |
| 14 | **56** | 26 | 中度 AI 味 | RELEASE-NOTES.md | 工程 | 3719 | 抽象表达:77 / 表达多样性:69 | 对齐、联动、链路 |
| 15 | **55** | 22 | 中度 AI 味 | TDD V1.0.md | 工程 | 8304 | 抽象表达:100 / 表达多样性:26 | 严格、里程碑、里程碑 |
| 16 | **55** | 12 | 中度 AI 味 | plan-sess_5b88fe46-7807-422e-8d39-305201cd9d6e.md | 工程 | 3332 | 抽象表达:100 / 表达多样性:49 | 需要注意的是、需要指出的是、换言之 |
| 17 | **55** | 28 | 中度 AI 味 | 代码审计报告 2026-09-07.md | 工程 | 3179 | 抽象表达:100 / 表达多样性:33 | 链路、系统性、兜底 |
| 18 | **54** | 20 | 中度 AI 味 | 技术协议交流.docx | 散文 | 616 | 长度规律:100 / 表达多样性:33 |  |
| 19 | **53** | 28 | 中度 AI 味 | phase-plan.md | 工程 | 9541 | 抽象表达:83 / 表达多样性:36 | 沉淀、沉淀、沉淀 |
| 20 | **53** | 18 | 中度 AI 味 | 00-summary.md | 工程 | 2500 | 抽象表达:65 / 表达多样性:68 | 链路、链路、链路 |
| 21 | **53** | 17 | 中度 AI 味 | 生图.md | 工程 | 2096 | 长度规律:100 / 句式重复:24 |  |
| 22 | **53** | 30 | 中度 AI 味 | TestDatas.md | 英文 | 1807 | 长度规律:100 / 表达多样性:20 |  |
| 23 | **53** | 7 | 中度 AI 味 | 8.保证设备质量的措施.docx | 散文 | 1151 | 抽象表达:100 / 表达多样性:27 | 确保、确保、确保 |
| 24 | **52** | 22 | 中度 AI 味 | 2026-09-10-m5-1-views-hardening.md | 工程 | 5528 | 抽象表达:73 / 表达多样性:44 | 闭环、闭环、对齐 |
| 25 | **52** | 26 | 中度 AI 味 | 【免费课程瑞客论坛 www.ruike1.com】微信小程序实战：从0到1开发咖啡点餐系统_文件目录.txt | 散文 | 1427 | 长度规律:100 / 表达多样性:15 |  |
| 26 | **52** | 13 | 中度 AI 味 | README.md | 工程 | 1237 | 抽象表达:55 / 长度规律:36 | 里程碑 |
| 27 | **52** | 12 | 中度 AI 味 | 12.应标偏差澄清及说明.docx | 散文 | 1045 | 抽象表达:80 / 表达多样性:32 | 同时、实际上、稳定性 |
| 28 | **51** | 26 | 中度 AI 味 | reasoning-rule.md | 英文 | 18022（截断） | 长度规律:100 / 句式重复:48 |  |
| 29 | **51** | 12 | 中度 AI 味 | Gate1记录表.md | 工程 | 3792 | 表达多样性:85 / 抽象表达:40 | 同时、所以、但是 |
| 30 | **51** | 5 | 中度 AI 味 | phase3-batch1-review.md | 工程 | 1547 | 抽象表达:54 / 表达多样性:40 | 链路、幂等 |
| 31 | **50** | 28 | 中度 AI 味 | domain-validation.md | 英文 | 18142（截断） | 长度规律:100 / 结构模板:32 |  |
| 32 | **50** | 22 | 中度 AI 味 | dedupe-report.md | 散文 | 16803（截断） | 长度规律:100 / 结构模板:32 | 拭目以待、拭目以待 |
| 33 | **50** | 29 | 中度 AI 味 | README.md | 工程 | 6355 | 抽象表达:55 / 表达多样性:54 | 闭环、对齐、链路 |
| 34 | **50** | — | 中度 AI 味 | f8049f6bc5999b932048d6ccabbb0470cfeab98f.md | 工程 | 5734 | 长度规律:100 / 结构模板:24 |  |
| 35 | **50** | — | 中度 AI 味 | fb5835e891f862cc4bede46d1c6a90b1a987e08b.md | 工程 | 5734 | 长度规律:100 / 结构模板:24 |  |
| 36 | **50** | 26 | 中度 AI 味 | MMCMICRO.TXT | 散文 | 3909 | 长度规律:100 / 句式重复:72 |  |
| 37 | **50** | 15 | 中度 AI 味 | 安全与加固说明.md | 工程 | 2839 | 表达多样性:58 / 长度规律:33 | 严格 |
| 38 | **50** | 8 | 中度 AI 味 | visuals.md | 工程 | 1977 | 长度规律:66 / 表达多样性:38 | 对齐 |
| 39 | **50** | 4 | 中度 AI 味 | README.md | 英文 | 1188 | 长度规律:100 / 结构模板:48 |  |
| 40 | **50** | 0 | 中度 AI 味 | README.md | 英文 | 1154 | 长度规律:100 / 结构模板:16 |  |
| 41 | **50** | 0 | 中度 AI 味 | README.md | 英文 | 1117 | 长度规律:100 / 结构模板:16 |  |
| 42 | **50** | 0 | 中度 AI 味 | README.md | 英文 | 1117 | 长度规律:100 / 结构模板:16 |  |
| 43 | **50** | 0 | 中度 AI 味 | README.md | 散文 | 1047 | 长度规律:100 / 连接词:0 |  |
| 44 | **50** | 0 | 中度 AI 味 | README.md | 散文 | 1047 | 长度规律:100 / 连接词:0 |  |
| 45 | **50** | 16 | 中度 AI 味 | kxTVAPIDemo.csproj.FileListAbsolute.txt | 散文 | 660 | 长度规律:100 / 连接词:0 |  |
| 46 | **49** | 29 | 中度 AI 味 | 01-产品设计.md | 散文 | 12239 | 抽象表达:42 / 表达多样性:62 | 再次、同时、因此 |
| 47 | **49** | 22 | 中度 AI 味 | style-profile.md | 英文 | 9010 | 长度规律:93 / 结构模板:32 |  |
| 48 | **49** | 22 | 中度 AI 味 | blueprint.md | 英文 | 6184 | 长度规律:90 / 句式重复:72 |  |
| 49 | **48** | 18 | 中度 AI 味 | lighting-profile.md | 英文 | 6393 | 长度规律:87 / 结构模板:32 |  |
| 50 | **48** | 16 | 中度 AI 味 | HANDOFF.md | 工程 | 3083 | 抽象表达:97 / 表达多样性:27 | 里程碑、里程碑 |

<details><summary>Top 50 完整路径</summary>

1. [80分] E:\ZCodeProjects\tab-recorder\README.md
2. [71分] E:\ZCodeProjects\dataease-dev-v2\docs\use-cases.md
3. [69分] E:\CodexProjects\HearthLanzhou\cloudfunctions\README.md
4. [68分] E:\CCProjects\GsslWebsite\公司简介.docx
5. [67分] E:\ZCodeProjects\StrongholdClash\README.md
6. [61分] E:\ZCodeProjects\mw-concept-video-repo\examples\introvert\文档\视频文稿.md
7. [61分] E:\ZCodeProjects\OpenSCADA\docs\实测报告-M6.3-ModbusTCP.md
8. [60分] E:\ZCodeProjects\SWEMap\docs\phase8-qa-report.md
9. [59分] E:\CodexProjects\HearthLanzhou\docs\03-开发计划.md
10. [58分] E:\ZCodeProjects\OpenSCADA\docs\superpowers\plans\2026-09-27-m6-0-cleanup.md
11. [58分] E:\ZCodeProjects\OpenSCADA\docs\superpowers\plans\2026-09-27-m6-3-device-test.md
12. [58分] D:\项目资料\大连石墨谷项目\5.保证交货期的措施.docx
13. [57分] E:\CCProjects\AutoAssetMgmtPlatform\docs\任务拆解-v2.0.md
14. [56分] E:\ZCodeProjects\SWEMap\final\RELEASE-NOTES.md
15. [55分] E:\ZCodeProjects\OpenSCADA\docs\TDD V1.0.md
16. [55分] E:\ZCodeProjects\AI Flavor Detector\.zcode\plans\plan-sess_5b88fe46-7807-422e-8d39-305201cd9d6e.md
17. [55分] E:\ZCodeProjects\OpenSCADA\docs\代码审计报告 2026-09-07.md
18. [54分] D:\项目资料\IRAN_SALCO\工作联系\技术协议交流.docx
19. [53分] E:\ZCodeProjects\SWEMap\docs\phase-plan.md
20. [53分] E:\ZCodeProjects\SWEMap\research\00-summary.md
21. [53分] E:\ZCodeProjects\字语诗图标\生图.md
22. [53分] E:\Studying\Python\Help\5.PythonDjango讲义\C06-Database\TestDatas.md
23. [53分] D:\项目资料\大连石墨谷项目\8.保证设备质量的措施.docx
24. [52分] E:\ZCodeProjects\OpenSCADA\docs\superpowers\plans\2026-09-10-m5-1-views-hardening.md
25. [52分] E:\Studying\微信小程序\rk1093-微信小程序实战：从0到1开发咖啡点餐系统\【免费课程瑞客论坛 www.ruike1.com】微信小程序实战：从0到1开发咖啡点餐系统_文件目录.txt
26. [52分] E:\CodexProjects\HearthLanzhou\docs\README.md
27. [52分] D:\项目资料\大连石墨谷项目\12.应标偏差澄清及说明.docx
28. [51分] E:\ZCodeProjects\3Dviz_Hogwarts\3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\reasoning-rule.md
29. [51分] E:\ZCodeProjects\StrongholdClash\Gate1记录表.md
30. [51分] E:\ZCodeProjects\SWEMap\docs\phase3-batch1-review.md
31. [50分] E:\ZCodeProjects\3Dviz_Hogwarts\3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\domain-validation.md
32. [50分] E:\ZCodeProjects\ZiVerse\scripts\output\dedupe-report.md
33. [50分] E:\ZCodeProjects\OpenSCADA\README.md
34. [50分] E:\ZCodeProjects\IndustrialAnalytics\.zcode\pw-report\data\f8049f6bc5999b932048d6ccabbb0470cfeab98f.md
35. [50分] E:\ZCodeProjects\IndustrialAnalytics\.zcode\pw-report\data\fb5835e891f862cc4bede46d1c6a90b1a987e08b.md
36. [50分] D:\项目资料\南山煅烧\南山煅烧\资料\SST-ESR2-CLX-RLL\MMCMICRO.TXT
37. [50分] E:\ZCodeProjects\IndustrialAnalytics\docs\安全与加固说明.md
38. [50分] E:\ZCodeProjects\mw-concept-video-repo\references\visuals.md
39. [50分] E:\CCProjects\AutoAssetMgmtPlatform\ui-prototype\README.md
40. [50分] E:\ZCodeProjects\OpenSCADA\client\README.md
41. [50分] E:\ZCodeProjects\LitGraph\.kilo\worktrees\freezing-woolen\web\README.md
42. [50分] E:\ZCodeProjects\LitGraph\web\README.md
43. [50分] E:\Assets\dataset\idiom-database\README.md
44. [50分] E:\ZCodeProjects\ZiVerse\data\idiom-database\README.md
45. [50分] E:\亚控KingSCADA资料\软件安装包\KingSCADA3.8(+IO3.8SP1)\BIN\program files\KingSCADA3.8\SDK\C#\API_EXAMPLE\kxTVAPIDemo\obj\x86\Release\kxTVAPIDemo.csproj.FileListAbsolute.txt
46. [49分] E:\CodexProjects\HearthLanzhou\docs\01-产品设计.md
47. [49分] E:\ZCodeProjects\3Dviz_Hogwarts\3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\style-profile.md
48. [49分] E:\ZCodeProjects\3Dviz_Hogwarts\3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\blueprint.md
49. [48分] E:\ZCodeProjects\3Dviz_Hogwarts\3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\lighting-profile.md
50. [48分] E:\ZCodeProjects\Across 1000\docs\HANDOFF.md

</details>

## 四、人工文档全量清单（按目录分组，组内按分数降序）

### 阿尔及利亚硅藻土

共 3 篇 · 平均 1.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 4 | 4 | 自然表达 | 附件1 自动化设计内容及要求.docx | 355 | docx | 散文 | 表达多样性:14 / 虚化限定:24 |
| 0 | 0 | 自然表达 | 孟凯个人从业经验.docx | 258 | docx | 散文 | 虚化限定:24 / 连接词:0 |
| 0 | 0 | 自然表达 | M0263A1-DF-150000-006联锁控制原理说明.docx | 239 | docx | 散文 | 虚化限定:25 / 连接词:0 |

### 白银铅锌厂焙烧2期

共 1 篇 · 平均 25 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 25 | 23 | 轻微 AI 味 | 参考资料\FF总线在冶金行业的应用.docx | 2004 | docx | 散文 | 表达多样性:22 / 虚化限定:47 |

### 包头神华0717_0748

共 3 篇 · 平均 12.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 35 | 0 | 轻微 AI 味 | 0748项目\0748项目交接资料\新建 文本文档.txt | 731 | txt | 散文 | 表达多样性:34 / 抽象表达:9 |
| 2 | 0 | 自然表达 | 0748项目\fra.txt | 92 | txt | 散文 | 连接词:100 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 0717\Global\141343_21.txt | 157 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### 打工羊项目同步文件/完整迁移清单.md

共 1 篇 · 平均 37 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 37 | 13 | 轻微 AI 味 | 完整迁移清单.md | 2856 | md | 工程 | 表达多样性:45 / 结构模板:50 |

### 大连石墨谷项目

共 4 篇 · 平均 40.8 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 58 | 5 | 中度 AI 味 | 5.保证交货期的措施.docx | 577 | docx | 散文 | 抽象表达:100 / 表达多样性:30 |
| 53 | 7 | 中度 AI 味 | 8.保证设备质量的措施.docx | 1151 | docx | 散文 | 抽象表达:100 / 表达多样性:27 |
| 52 | 12 | 中度 AI 味 | 12.应标偏差澄清及说明.docx | 1045 | docx | 散文 | 抽象表达:80 / 表达多样性:32 |
| 0 | 25 | 自然表达 | 大连石墨谷煅烧集中控制系统方案.docx | 6501 | docx | 散文 | 句式重复:48 / 结构模板:26 |

### 互助低压变频

共 3 篇 · 平均 21 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 26 | 8 | 轻微 AI 味 | 改造方案.docx | 1209 | docx | 散文 | 表达多样性:25 / 抽象表达:1 |
| 19 | 23 | 自然表达 | 规格书.docx | 4739 | docx | 散文 | 表达多样性:19 / 结构模板:26 |
| 18 | 8 | 自然表达 | 智能控制系统可行性报告.docx | 1362 | docx | 散文 | 表达多样性:20 / 连接词:22 |

### 嘉峪关索通盛源炭材料

共 17 篇 · 平均 5.9 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 28 | 0 | 轻微 AI 味 | 索通盛源一期安装变更说明.docx | 265 | docx | 散文 | 表达多样性:30 / 虚化限定:10 |
| 24 | 4 | 轻微 AI 味 | 交工资料\竣工图\索通盛源竣工图-周工审核\G4396-11D 综合管网\G4396-11D-2 设计说明书.docx | 1076 | docx | 散文 | 表达多样性:29 / 虚化限定:13 |
| 12 | 0 | 自然表达 | 原料库\原料车间第一批（本次）安装设备统计2024.0701.docx | 355 | docx | 散文 | 长度规律:15 / 虚化限定:25 |
| 9 | 8 | 自然表达 | 交工资料\竣工图\索通盛源自控资料汇总_zjh\盛源工程量签发任务单\索通盛源竣工图-新\G4396-石墨化、电阻料、空压站_竣工图\G4396-2／10／14D\G4396-2／10／14DF-2 防雷设计说明书.docx | 1180 | docx | 散文 | 表达多样性:16 / 连接词:41 |
| 9 | 8 | 自然表达 | 交工资料\竣工图\索通盛源自控资料汇总_zjh\盛源工程量签发任务单新\索通盛源设计图纸\G4396-石墨化、电阻料、空压站\G4396-2／10／14DF-2 防雷设计说明书.docx | 1180 | docx | 散文 | 表达多样性:16 / 连接词:41 |
| 8 | 8 | 自然表达 | 交工资料\竣工图\索通盛源自控资料汇总_zjh\盛源工程量签发任务单新\索通盛源设计图纸\G4396-柴油发电机房\G4396-17DF-2 防雷设计说明书.docx | 1085 | docx | 散文 | 表达多样性:15 / 连接词:46 |
| 4 | 27 | 自然表达 | 原料库\设计资料\索通盛源二期原料处理车间加料小车招标技术条件.docx | 1796 | docx | 散文 | 表达多样性:8 / 结构模板:42 |
| 3 | 0 | 自然表达 | 原料库\交工资料\IO表封面.docx | 86 | docx | 散文 | 长度规律:10 / 连接词:0 |
| 3 | 0 | 自然表达 | 原料库\交工资料\图纸封面.docx | 86 | docx | 散文 | 长度规律:10 / 连接词:0 |
| 0 | 0 | 自然表达 | 原料库\交工资料\原料车间安装设备补充说明.docx | 433 | docx | 散文 | 虚化限定:25 / 连接词:0 |
| 0 | 11 | 自然表达 | 交工资料\结算书封面.docx | 124 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 9 | 自然表达 | 原料库\交工资料\工程竣工资料册\封面.docx | 119 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 10 | 自然表达 | 交工资料\工程竣工资料册\封面.docx | 109 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 交工资料\图纸封面.docx | 84 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 交工资料\IO表封面.docx | 79 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 除尘系统\16F1FJ1XL - Modbus rtu_V16_V17__1700.5.401.1_2023-07-17_09_40_24.txt | 25 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 除尘系统\7G7F1GB1XL - Modbus rtu_V16_V17__1700.5.401.1_2023-07-17_09_38_50.txt | 25 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### 锦港气垫皮带

共 1 篇 · 平均 21 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 21 | 8 | 轻微 AI 味 | 电气设备及控制要求.docx | 718 | docx | 散文 | 抽象表达:10 / 表达多样性:10 |

### 酒钢三空

共 1 篇 · 平均 43 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 43 | 29 | 中度 AI 味 | 2.酒钢集团炼轧厂工艺装备提升及产品结构调整项目4200mm宽厚板工程-三空压站改造土建、机电设备安装施工技术规格书（2024.11.6终稿）.docx | 19378＊ | docx | 散文 | 表达多样性:30 / 抽象表达:17 |

### 卷烟厂除尘器

共 2 篇 · 平均 36.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 42 | 8 | 中度 AI 味 | 南阳卷烟厂\逻辑控制说明.docx | 389 | docx | 散文 | 长度规律:21 / 表达多样性:27 |
| 31 | 4 | 轻微 AI 味 | 天水卷烟厂\天水烟厂丝束除尘器新增启动插板阀电控要求及说明.docx | 579 | docx | 散文 | 表达多样性:32 / 结构模板:18 |

### 蓝星纤维干燥机

共 1 篇 · 平均 28 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 28 | 1 | 轻微 AI 味 | 蓝星干燥机改造方案.docx | 465 | docx | 散文 | 表达多样性:27 / 连接词:48 |

### 洛震兰铝二厂残压机

共 1 篇 · 平均 0 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 0 | 0 | 自然表达 | IO.txt | 70 | txt | 散文 | 连接词:0 / 开头结尾:0 |

### 南山煅烧

共 4 篇 · 平均 12.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | 26 | 中度 AI 味 | 南山煅烧\资料\SST-ESR2-CLX-RLL\MMCMICRO.TXT | 3909 | txt | 散文 | 长度规律:100 / 句式重复:72 |
| 0 | 0 | 自然表达 | 南山煅烧大屏资料\新建 文本文档.txt | 51 | txt | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 南山LED大屏\LED屏幕软件\SCL2008  V3.11\必看.txt | 19 | txt | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 南山煅烧\资料\SST-ESR2-CLX-RLL\Ladder Sample Code For ControlLogix\Generic\新建 文本文档.txt | 12 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### 宁东罐式炉改造

共 1 篇 · 平均 42 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 42 | 17 | 中度 AI 味 | 宁东罐式炉项目_售后服务.docx | 574 | docx | 散文 | 长度规律:21 / 表达多样性:30 |

### 青铜峡铝厂改造

共 4 篇 · 平均 48.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | 18 | 中度 AI 味 | 青铜峡旧在用程序\CXJ_qingtong\REPORT.DBF\REPORT.TXT | 122 | txt | 英文 | 长度规律:100 / 连接词:0 |
| 50 | 18 | 中度 AI 味 | 青铜峡旧在用程序\GLB_32v6.3_qingtong_220106\qingtong\REPORT.DBF\REPORT.TXT | 122 | txt | 英文 | 长度规律:100 / 连接词:0 |
| 50 | 18 | 中度 AI 味 | 青铜峡项目\CXJ_qingtong\REPORT.DBF\REPORT.TXT | 122 | txt | 英文 | 长度规律:100 / 连接词:0 |
| 43 | 7 | 中度 AI 味 | 青铜峡旧在用程序\CXJ_PLC5QI_202201061.TXT | 93 | txt | 英文 | 长度规律:66 / 连接词:0 |

### 山西新材料

共 4 篇 · 平均 51.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 53 | 5 | 中度 AI 味 | 沥青储运\备注.txt | 62 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 53 | 5 | 中度 AI 味 | 空压站\备注.txt | 62 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 50 | 16 | 中度 AI 味 | 残极清理车间_三联\备注：.txt | 152 | txt | 散文 | 长度规律:100 / 句式重复:24 |
| 50 | 16 | 中度 AI 味 | 煅后焦_三联\备注：.txt | 151 | txt | 散文 | 长度规律:100 / 句式重复:24 |

### 索通二期操作站升级改造

共 2 篇 · 平均 29.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 45 | 9 | 中度 AI 味 | 新增报警变更.txt | 274 | txt | 散文 | 长度规律:73 / 结构模板:16 |
| 14 | 9 | 自然表达 | 山东龙城新增配料秤修改记录.docx | 715 | docx | 散文 | 表达多样性:20 / 结构模板:34 |

### 索通临邑齐力

共 3 篇 · 平均 0 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 0 | 14 | 自然表达 | 煅烧控制区\港晖皮带秤.docx | 197 | docx | 散文 | 长度规律:8 / 句式重复:48 |
| 0 | 0 | 自然表达 | 动力控制区\煅烧脱硫\STTL_HMI\PAS\DelList.txt | 23 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 动力控制区\煅烧脱硫\STTL_HMI\yg1105\PAS\DelList.txt | 23 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### 王洼选煤厂

共 2 篇 · 平均 33.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 40 | 8 | 轻微 AI 味 | 通用授权\通用授权支持的软件.txt | 143 | txt | 散文 | 长度规律:47 / 句式重复:24 |
| 27 | 4 | 轻微 AI 味 | 20260106\天津矿嘉收尘器\新增除尘器记录.txt | 265 | txt | 散文 | 表达多样性:20 / 连接词:100 |

### 迅雷下载/cat-catch-2.6.1

共 2 篇 · 平均 26.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 53 | 4 | 中度 AI 味 | .github\ISSUE_TEMPLATE\功能-添加-修改-增强-请求.md | 90 | md | 散文 | 长度规律:100 / 连接词:0 |
| 0 | 5 | 自然表达 | README_en.md | 2708 | md | 英文 | 表达多样性:5 / 结构模板:32 |

### 迅雷下载/PDF工具箱

共 2 篇 · 平均 0 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 0 | 5 | 自然表达 | OCR使用.txt | 123 | txt | 散文 | 句式重复:24 / 连接词:0 |
| 0 | 0 | 自然表达 | 蓝奏.txt | 43 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### 亚控KingSCADA资料/2KingSCADA3.8新锁机器码更新指南.docx

共 1 篇 · 平均 0 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 0 | 0 | 自然表达 | 2KingSCADA3.8新锁机器码更新指南.docx | 278 | docx | 散文 | 句式重复:24 / 连接词:0 |

### 亚控KingSCADA资料/软件安装包

共 5 篇 · 平均 20.4 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | 16 | 中度 AI 味 | KingSCADA3.8(+IO3.8SP1)\BIN\program files\KingSCADA3.8\SDK\C#\API_EXAMPLE\kxTVAPIDemo\obj\x86\Release\kxTVAPIDemo.csproj.FileListAbsolute.txt | 660 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 50 | 4 | 中度 AI 味 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\DCOMConfig\Server_Config\Description document.txt | 102 | txt | 英文 | 长度规律:100 / 连接词:0 |
| 2 | 0 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\BIN\Driver\OMRON_Ethernet.ini使用说明.txt | 278 | txt | 散文 | 表达多样性:10 / 虚化限定:21 |
| 0 | 0 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\DCOMConfig\Client_Config\Description document.txt | 26 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | KingSCADA3.8(+IO3.8SP1)\IOServer\program files\KingIOServer3.8SP1\DCOMConfig\Server_Config\OPCname.txt | 20 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### 营口忠旺铝业1.1期

共 4 篇 · 平均 15.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 46 | 27 | 中度 AI 味 | 项目资料\生阳极调试方案.docx | 2855 | docx | 散文 | 抽象表达:45 / 表达多样性:16 |
| 15 | 27 | 自然表达 | 项目资料\空压站及全厂加压泵房自控技术条件20140104.docx | 4750 | docx | 散文 | 表达多样性:18 / 结构模板:26 |
| 0 | 27 | 自然表达 | 项目资料\成型车间操作规程.docx | 6436 | docx | 散文 | 连接词:46 / 结构模板:26 |
| 0 | 0 | 自然表达 | 项目资料\空压站和全厂加压泵房自控系统报价函.docx | 168 | docx | 散文 | 连接词:0 / 开头结尾:0 |

### 营口忠旺铝业1.2期

共 4 篇 · 平均 35.8 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 48 | 4 | 中度 AI 味 | 生阳极备份\项目资料\成型车间招标澄清.docx | 55 | docx | 散文 | 长度规律:75 / 连接词:0 |
| 39 | 2 | 轻微 AI 味 | 生阳极备份\项目资料\to 张庆勇-成型车间招标澄清 - 20170802.docx | 529 | docx | 散文 | 表达多样性:30 / 长度规律:19 |
| 28 | 4 | 轻微 AI 味 | 生阳极备份\项目资料\1.2期-成型自控招标说明.docx | 1261 | docx | 散文 | 表达多样性:30 / 结构模板:22 |
| 28 | 4 | 轻微 AI 味 | 生阳极备份\项目资料\1.2期-成型自控招标说明_1.docx | 1261 | docx | 散文 | 表达多样性:30 / 结构模板:22 |

### 营口忠旺铝业2期

共 5 篇 · 平均 31.2 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 57 | 0 | 中度 AI 味 | 空压站技术协议变更.docx | 216 | docx | 散文 | 抽象表达:100 / 表达多样性:30 |
| 42 | 0 | 中度 AI 味 | 四期煅烧自控二次澄清-20181103.docx | 549 | docx | 散文 | 表达多样性:26 / 抽象表达:16 |
| 30 | 0 | 轻微 AI 味 | 自控澄清.docx | 441 | docx | 散文 | 表达多样性:30 / 虚化限定:25 |
| 27 | 27 | 轻微 AI 味 | 全厂供水加压泵房（含雨水收集池二）自控技术条jkjkjk件20140104.docx | 4385 | docx | 散文 | 表达多样性:25 / 结构模板:26 |
| 0 | 0 | 自然表达 | 设计院图纸\图纸问题.docx | 30 | docx | 散文 | 连接词:0 / 开头结尾:0 |

### 云南索通

共 8 篇 · 平均 3.6 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 29 | 8 | 轻微 AI 味 | tmp_tag\TAG\.zcode\plans\plan-sess_14b824f7-9c21-4b67-8b99-e47b718cad02.md | 993 | md | 散文 | 表达多样性:32 / 结构模板:36 |
| 0 | 0 | 自然表达 | 焙烧一车间\20260727焙烧176脱硝\20260727焙烧176脱硝\OPC\UaClient\Trace\CcUaDAS.txt | 181 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 焙烧二车间\1号编组解机器人\机器人程序\Library\DelList.txt | 16 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 焙烧二车间\1号编组解机器人\机器人程序\PAS\DelList.txt | 16 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 焙烧二车间\2号编解组机器人\nanxiantiaowanABB\Library\DelList.txt | 16 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 焙烧二车间\2号编解组机器人\nanxiantiaowanABB\PAS\DelList.txt | 16 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 焙烧二车间\1号编组解机器人\机器人程序\ScriptLib\DelList.txt | 3 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 焙烧二车间\2号编解组机器人\nanxiantiaowanABB\ScriptLib\DelList.txt | 3 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### 中秋1井

共 3 篇 · 平均 0 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 0 | 4 | 自然表达 | modbus_config.txt | 733 | txt | 散文 | 虚化限定:25 / 连接词:0 |
| 0 | 4 | 自然表达 | 巴州嘉华_库尔勒\MK\modbus_config.txt | 733 | txt | 散文 | 虚化限定:25 / 连接词:0 |
| 0 | 4 | 自然表达 | 程序与组态画面备份\巴州嘉华_库尔勒\modbus_config.txt | 733 | txt | 散文 | 虚化限定:25 / 连接词:0 |

### Assets/dataset

共 15 篇 · 平均 13.7 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | 0 | 中度 AI 味 | idiom-database\README.md | 1047 | md | 散文 | 长度规律:100 / 连接词:0 |
| 49 | 4 | 中度 AI 味 | chinese-xinhua\scripts\README.md | 225 | md | 散文 | 长度规律:96 / 结构模板:16 |
| 30 | 7 | 轻微 AI 味 | chinese-poetry\README.md | 5691 | md | 散文 | 表达多样性:32 / 句式重复:24 |
| 30 | 4 | 轻微 AI 味 | chinese-poetry\纳兰性德\README.md | 451 | md | 散文 | 表达多样性:30 / 长度规律:6 |
| 18 | 17 | 自然表达 | chinese-poetry\宋词\README.md | 2194 | md | 工程 | 表达多样性:26 / 结构模板:12 |
| 12 | 12 | 自然表达 | chinese-poetry\诗经\README.md | 405 | md | 散文 | 表达多样性:21 / 结构模板:34 |
| 9 | 4 | 自然表达 | chinese-poetry\四书五经\README.md | 320 | md | 散文 | 长度规律:13 / 句式重复:24 |
| 7 | 0 | 自然表达 | chinese-poetry\rank\README.md | 782 | md | 散文 | 表达多样性:12 / 连接词:92 |
| 0 | 12 | 自然表达 | chinese-poetry\五代诗词\huajianji\README.md | 520 | md | 散文 | 结构模板:34 / 连接词:0 |
| 0 | 11 | 自然表达 | chinese-dictionary\character\README.md | 495 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | chinese-poetry\strains\README.md | 489 | md | 散文 | 连接词:62 / 开头结尾:0 |
| 0 | 9 | 自然表达 | chinese-poetry\水墨唐诗\README.md | 284 | md | 散文 | 结构模板:16 / 连接词:0 |
| 0 | 0 | 自然表达 | chinese-poetry\幽梦影\README.md | 226 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | chinese-dictionary\idiom\README.md | 140 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | chinese-dictionary\word\README.md | 137 | md | 散文 | 连接词:0 / 开头结尾:0 |

### CCProjects/AutoAssetMgmtPlatform

共 24 篇 · 平均 30.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 57 | 26 | 中度 AI 味 | docs\任务拆解-v2.0.md | 5097 | md | 工程 | 抽象表达:100 / 表达多样性:48 |
| 50 | 4 | 中度 AI 味 | ui-prototype\README.md | 1188 | md | 英文 | 长度规律:100 / 结构模板:48 |
| 50 | 5 | 中度 AI 味 | backend\.pytest_cache\README.md | 259 | md | 英文 | 长度规律:100 / 连接词:0 |
| 50 | 5 | 中度 AI 味 | discovery\.pytest_cache\README.md | 259 | md | 英文 | 长度规律:100 / 连接词:0 |
| 50 | 5 | 中度 AI 味 | probe\.pytest_cache\README.md | 259 | md | 英文 | 长度规律:100 / 连接词:0 |
| 47 | 18 | 中度 AI 味 | docs\项目进度.md | 17678＊ | md | 工程 | 抽象表达:51 / 表达多样性:35 |
| 46 | 4 | 中度 AI 味 | discovery\README.md | 777 | md | 工程 | 抽象表达:67 / 表达多样性:17 |
| 45 | 8 | 中度 AI 味 | .zcode\plans\plan-sess_fb746ca1-7de8-4646-9e93-51c4a479b948.md | 1817 | md | 散文 | 抽象表达:39 / 表达多样性:40 |
| 42 | 25 | 中度 AI 味 | CLAUDE.md | 5918 | md | 工程 | 抽象表达:41 / 表达多样性:18 |
| 41 | 12 | 中度 AI 味 | .zcode\plans\plan-sess_d43c4a69-ea53-4be0-97bb-40cbb421aa89.md | 2222 | md | 工程 | 表达多样性:38 / 抽象表达:23 |
| 39 | 11 | 轻微 AI 味 | docs\开发文档-v2.0.md | 11536 | md | 工程 | 抽象表达:22 / 表达多样性:18 |
| 39 | 16 | 轻微 AI 味 | .zcode\plans\plan-sess_d4e1a67b-30e0-4b82-b4e1-26b232877557.md | 1923 | md | 散文 | 表达多样性:48 / 结构模板:68 |
| 38 | 15 | 轻微 AI 味 | docs\审计报告-codeguardian-2026-10-09.md | 4701 | md | 工程 | 表达多样性:32 / 抽象表达:10 |
| 36 | 4 | 轻微 AI 味 | probe\reports\passive_proof_20260821_091645.txt | 567 | txt | 散文 | 长度规律:18 / 表达多样性:20 |
| 34 | 33 | 轻微 AI 味 | 开发文档.md | 13359 | md | 工程 | 抽象表达:17 / 结构模板:100 |
| 24 | 4 | 轻微 AI 味 | .zcode\plans\plan-sess_09e3ae3e-705d-4f17-b824-bbcfa1faa45b.md | 3489 | md | 工程 | 表达多样性:24 / 结构模板:48 |
| 11 | 4 | 自然表达 | probe\reports\passive_proof_20261009_183814.txt | 596 | txt | 散文 | 表达多样性:20 / 虚化限定:25 |
| 11 | 4 | 自然表达 | probe\reports\passive_proof_20260821_091713.txt | 585 | txt | 散文 | 表达多样性:20 / 虚化限定:25 |
| 11 | 4 | 自然表达 | probe\reports\passive_proof_20260821_092233.txt | 585 | txt | 散文 | 表达多样性:20 / 虚化限定:25 |
| 6 | 0 | 自然表达 | probe\reports\passive_proof_20260821_091604.txt | 667 | txt | 散文 | 表达多样性:20 / 虚化限定:25 |
| 6 | 0 | 自然表达 | probe\reports\passive_proof_20260821_091624.txt | 664 | txt | 散文 | 表达多样性:20 / 虚化限定:25 |
| 0 | 20 | 自然表达 | docs\数据库字典.md | 8670 | md | 工程 | 表达多样性:7 / 结构模板:36 |
| 0 | 0 | 自然表达 | probe\README.md | 981 | md | 散文 | 表达多样性:16 / 连接词:0 |
| 0 | 0 | 自然表达 | PostgreSQL.txt | 20 | txt | 散文 | 连接词:0 / 开头结尾:0 |

### CCProjects/ExcelAnalysis

共 1 篇 · 平均 1 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 4 | 自然表达 | CLAUDE.local.md | 144 | md | 散文 | 结构模板:34 / 连接词:0 |

### CCProjects/GsslWebsite

共 10 篇 · 平均 22 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 68 | 14 | 浓厚 AI 味 | 公司简介.docx | 1037 | docx | 散文 | 抽象表达:100 / 长度规律:51 |
| 41 | 19 | 中度 AI 味 | 项目学习\00-学习路线.md | 996 | md | 工程 | 表达多样性:75 / 结构模板:38 |
| 29 | 29 | 轻微 AI 味 | gsslac-next\开发文档.md | 15350 | md | 工程 | 表达多样性:11 / 抽象表达:7 |
| 29 | 19 | 轻微 AI 味 | gsslac-next\debug_notes.md | 4330 | md | 工程 | 长度规律:16 / 表达多样性:4 |
| 19 | 11 | 自然表达 | gsslac-next\out\cases\index.txt | 17577 | txt | 散文 | 表达多样性:22 / 结构模板:32 |
| 18 | 17 | 自然表达 | gsslac-next\out\about\index.txt | 17300 | txt | 散文 | 表达多样性:21 / 结构模板:38 |
| 16 | 15 | 自然表达 | gsslac-next\out\about\company\index.txt | 14488 | txt | 散文 | 表达多样性:20 / 结构模板:36 |
| 0 | 4 | 自然表达 | gsslac-next\CLAUDE.md | 693 | md | 散文 | 表达多样性:7 / 虚化限定:5 |
| 0 | 0 | 自然表达 | gsslac-next\AGENTS.md | 279 | md | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | gsslac-next\out\robots.txt | 94 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### CCProjects/SnakeGame

共 1 篇 · 平均 32 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 32 | 12 | 轻微 AI 味 | CLAUDE.md | 677 | md | 工程 | 表达多样性:36 / 结构模板:51 |

### CCProjects/StockAnalysis

共 1 篇 · 平均 50 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | 5 | 中度 AI 味 | .pytest_cache\README.md | 259 | md | 英文 | 长度规律:100 / 连接词:0 |

### CCProjects/tab-recorder

共 6 篇 · 平均 37.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | 9 | 中度 AI 味 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\main\assets\res\GlossaryTemplate.txt | 57 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 50 | 9 | 中度 AI 味 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\side-panel\assets\res\GlossaryTemplate.txt | 57 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 45 | 23 | 中度 AI 味 | docs\PRD.md | 8343 | md | 工程 | 抽象表达:44 / 表达多样性:63 |
| 42 | 25 | 中度 AI 味 | README.md | 2235 | md | 工程 | 表达多样性:59 / 抽象表达:10 |
| 38 | 28 | 轻微 AI 味 | docs\TDD.md | 17199＊ | md | 工程 | 表达多样性:26 / 抽象表达:12 |
| 0 | 0 | 自然表达 | .diag-profile\Default\Extensions\iikmkjmpaadaobahmlepeloendndfphd\5.5.1_0\vendor\saveas\LICENSE.md | 908 | md | 英文 | 表达多样性:8 / 连接词:0 |

### CodexProjects/HearthLanzhou

共 8 篇 · 平均 48 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 69 | 13 | 浓厚 AI 味 | cloudfunctions\README.md | 680 | md | 散文 | 长度规律:100 / 抽象表达:85 |
| 59 | 31 | 中度 AI 味 | docs\03-开发计划.md | 9146 | md | 工程 | 抽象表达:100 / 表达多样性:58 |
| 52 | 13 | 中度 AI 味 | docs\README.md | 1237 | md | 工程 | 抽象表达:55 / 长度规律:36 |
| 49 | 29 | 中度 AI 味 | docs\01-产品设计.md | 12239 | md | 散文 | 抽象表达:42 / 表达多样性:62 |
| 45 | 32 | 中度 AI 味 | docs\PROGRESS.md | 15245 | md | 工程 | 表达多样性:51 / 抽象表达:30 |
| 43 | 8 | 中度 AI 味 | .zcode\plans\plan-sess_5d024d63-4074-47ea-8d08-832085411be0.md | 1945 | md | 散文 | 抽象表达:40 / 表达多样性:29 |
| 35 | 7 | 轻微 AI 味 | data\shops-import-guide.md | 2258 | md | 工程 | 表达多样性:42 / 结构模板:36 |
| 32 | 11 | 轻微 AI 味 | .zcode\plans\plan-sess_92911e27-79f3-4815-b4f8-152956b514aa.md | 1646 | md | 散文 | 表达多样性:21 / 抽象表达:8 |

### CodexProjects/working-sheep

共 15 篇 · 平均 16.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 54 | 15 | 中度 AI 味 | 代码评审.md | 157 | md | 散文 | 长度规律:99 / 连接词:100 |
| 47 | 23 | 中度 AI 味 | docs\宝箱开出物品表.md | 3503 | md | 散文 | 长度规律:68 / 连接词:0 |
| 38 | 29 | 轻微 AI 味 | docs\数据表设计文档v2.0.md | 9110 | md | 工程 | 抽象表达:16 / 表达多样性:22 |
| 34 | 33 | 轻微 AI 味 | AGENTS.md | 7931 | md | 工程 | 表达多样性:35 / 结构模板:100 |
| 33 | 19 | 轻微 AI 味 | docs\食材&道具格产出物品表.md | 1188 | md | 散文 | 长度规律:22 / 表达多样性:3 |
| 30 | 19 | 轻微 AI 味 | docs\V4.1_开发任务单.md | 3283 | md | 工程 | 表达多样性:15 / 长度规律:7 |
| 3 | 24 | 自然表达 | docs\CODING_LESSONS.md | 13727 | md | 工程 | 表达多样性:9 / 结构模板:50 |
| 3 | 16 | 自然表达 | docs\UI替换指导.md | 4523 | md | 工程 | 表达多样性:11 / 结构模板:53 |
| 2 | 7 | 自然表达 | docs\装饰物factoryKind清单.md | 193 | md | 散文 | 连接词:100 / 结构模板:18 |
| 0 | 19 | 自然表达 | docs\PROGRESS.md | 18384＊ | md | 工程 | 结构模板:100 / 表达多样性:5 |
| 0 | 34 | 自然表达 | docs\卡牌card_id清单.md | 6246 | md | 散文 | 结构模板:16 / 连接词:0 |
| 0 | 17 | 自然表达 | docs\UI替换操作手册.md | 5174 | md | 工程 | 结构模板:84 / 表达多样性:2 |
| 0 | 32 | 自然表达 | docs\物品item_id清单.md | 3875 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 4 | 自然表达 | CLAUDE.md | 1342 | md | 散文 | 表达多样性:10 / 结构模板:50 |
| 0 | 0 | 自然表达 | _legacy\README.md | 890 | md | 工程 | 连接词:8 / 虚化限定:5 |

### IRAN_SALCO

共 41 篇 · 平均 7.8 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 54 | 20 | 中度 AI 味 | 工作联系\技术协议交流.docx | 616 | docx | 散文 | 长度规律:100 / 表达多样性:33 |
| 43 | 5 | 中度 AI 味 | 其他厂家资料\黑法净化\黑法系统控制要求(补充).txt | 292 | txt | 散文 | 表达多样性:33 / 长度规律:21 |
| 42 | 8 | 中度 AI 味 | 招投标\投标澄清.docx | 380 | docx | 散文 | 长度规律:29 / 表达多样性:38 |
| 41 | 1 | 中度 AI 味 | 工作联系\缺少图纸清单.docx | 182 | docx | 散文 | 长度规律:38 / 结构模板:16 |
| 38 | 4 | 轻微 AI 味 | 技术文档\wincc连远程OPC Server.docx | 577 | docx | 散文 | 表达多样性:31 / 抽象表达:15 |
| 31 | 4 | 轻微 AI 味 | 订货相关\现场变更\变更项.docx | 430 | docx | 散文 | 表达多样性:30 / 句式重复:24 |
| 18 | 5 | 自然表达 | 技术文档\wincc安装需求报错.docx | 799 | docx | 散文 | 表达多样性:25 / 连接词:21 |
| 7 | 11 | 自然表达 | OperationManual\OperationManual_E\6021OperationManua_E.docx | 16693＊ | docx | 英文 | 表达多样性:15 / 句式重复:48 |
| 7 | 11 | 自然表达 | OperationManual\OperationManual_Ev1\6021OperationManua_E1.docx | 16693＊ | docx | 英文 | 表达多样性:15 / 句式重复:48 |
| 6 | 16 | 自然表达 | OperationManual\OperationManual_E\6061OperationManua_E.docx | 15248 | docx | 英文 | 表达多样性:14 / 句式重复:48 |
| 6 | 16 | 自然表达 | OperationManual\OperationManual_Ev1\6061OperationManua_E.docx | 15248 | docx | 英文 | 表达多样性:14 / 句式重复:48 |
| 4 | 16 | 自然表达 | OperationManual\OperationManual_E\6031200OperationManua_E.docx | 16715＊ | docx | 英文 | 表达多样性:13 / 句式重复:48 |
| 4 | 16 | 自然表达 | OperationManual\OperationManual_Ev1\6031200OperationManua_E.docx | 16715＊ | docx | 英文 | 表达多样性:13 / 句式重复:48 |
| 4 | 14 | 自然表达 | OperationManual\OperationManual_E\6071OperationManua_E.docx | 16704＊ | docx | 英文 | 表达多样性:13 / 句式重复:48 |
| 4 | 14 | 自然表达 | OperationManual\OperationManual_Ev1\6071OperationManua_E.docx | 16704＊ | docx | 英文 | 表达多样性:13 / 句式重复:48 |
| 2 | 11 | 自然表达 | OperationManual\OperationManual_E\6031100OperationManua_E.docx | 16750＊ | docx | 英文 | 表达多样性:12 / 句式重复:48 |
| 2 | 11 | 自然表达 | OperationManual\OperationManual_Ev1\6031100OperationManua_E.docx | 16750＊ | docx | 英文 | 表达多样性:12 / 句式重复:48 |
| 2 | 11 | 自然表达 | OperationManual\OperationManual_Ev1\6031OperationManual_En1.docx | 16745＊ | docx | 英文 | 表达多样性:12 / 句式重复:48 |
| 2 | 17 | 自然表达 | OperationManual\OperationManual_E\6011OperationManua_E.docx | 16676＊ | docx | 英文 | 表达多样性:12 / 句式重复:48 |
| 2 | 17 | 自然表达 | OperationManual\OperationManual_Ev1\6011OperationManua_E1.docx | 16676＊ | docx | 英文 | 表达多样性:12 / 句式重复:48 |
| 1 | 11 | 自然表达 | 技术文档\Windows Server 2012 R2路由功能部署.docx | 334 | docx | 散文 | 虚化限定:25 / 结构模板:16 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_E\6031400OperationManua_E.docx | 16734＊ | docx | 英文 | 表达多样性:6 / 句式重复:48 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_Ev1\6031400OperationManua_E.docx | 16734＊ | docx | 英文 | 表达多样性:6 / 句式重复:48 |
| 0 | 17 | 自然表达 | OperationManual\OperationManual_Ev1\6081OperationManual_En .docx | 14448 | docx | 英文 | 句式重复:48 / 结构模板:16 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_E\6091OperationManua_E.docx | 13683 | docx | 英文 | 表达多样性:9 / 句式重复:48 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_E\6081OperationManua_E.docx | 13395 | docx | 英文 | 表达多样性:8 / 句式重复:48 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_Ev1\6081OperationManua_E.docx | 13395 | docx | 英文 | 表达多样性:8 / 句式重复:48 |
| 0 | 21 | 自然表达 | OperationManual\OperationManual_Ev1\6011OperationManual_En.docx | 13374 | docx | 英文 | 表达多样性:8 / 句式重复:48 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_E\6033OperationManua_E.docx | 12796 | docx | 英文 | 表达多样性:10 / 句式重复:48 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_Ev1\6033OperationManua_E1.docx | 12796 | docx | 英文 | 表达多样性:10 / 句式重复:48 |
| 0 | 19 | 自然表达 | 发货资料\自控系统安装使用说明.docx | 10956 | docx | 散文 | 句式重复:24 / 结构模板:22 |
| 0 | 8 | 自然表达 | 技术文档\Windows server 2008 R2充当路由器实现网络的互联.docx | 3557 | docx | 散文 | 连接词:100 / 表达多样性:4 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_E\6051OperationManua_E.docx | 1042 | docx | 英文 | 句式重复:24 / 虚化限定:13 |
| 0 | 16 | 自然表达 | OperationManual\OperationManual_Ev1\6051OperationManua_E.docx | 1042 | docx | 英文 | 句式重复:24 / 虚化限定:13 |
| 0 | 0 | 自然表达 | 招投标\中色伊朗南方铝_2标段_技术协议补充说明.docx | 537 | docx | 散文 | 虚化限定:4 / 连接词:0 |
| 0 | 0 | 自然表达 | 其他厂家资料\Innovatherm\0101S10-P-CON 043 INV燃烧控制系统随机资料\Leisenburg燃烧控制系统随机资料-6041CP005\随机资料封面.docx | 179 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 工作联系\图纸疑问.docx | 161 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 其他厂家资料\威海正大天车加料\天车加料原理图瑕疵.docx | 136 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 技术文档\命令行安装net3.5.docx | 82 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 技术文档\wincc子面板中访问不带前缀的变量.docx | 53 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | 其他厂家资料\电解水处理器电解阻垢器\电解水处理器电解阻垢器程序180312\密码.txt | 6 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### PyCodes/.pytest_cache

共 1 篇 · 平均 50 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | 5 | 中度 AI 味 | README.md | 252 | md | 英文 | 长度规律:100 / 连接词:0 |

### PyCodes/Reader

共 7 篇 · 平均 29.9 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 56 | 10 | 中度 AI 味 | db\books\三国演义.txt | 352 | txt | 散文 | 长度规律:65 / 表达多样性:67 |
| 53 | 9 | 中度 AI 味 | db\books\恐龙大冒险.txt | 117 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 52 | 18 | 中度 AI 味 | db\books\昆虫记.txt | 150 | txt | 散文 | 长度规律:98 / 结构模板:20 |
| 48 | 3 | 中度 AI 味 | db\books\西游记.txt | 143 | txt | 散文 | 长度规律:73 / 结构模板:18 |
| 0 | 19 | 自然表达 | db\story_catalog.txt | 136 | txt | 散文 | 结构模板:16 / 连接词:0 |
| 0 | 8 | 自然表达 | db\books\天龙八部.txt | 97 | txt | 散文 | 结构模板:22 / 连接词:0 |
| 0 | 0 | 自然表达 | db\books\倚天屠龙记.txt | 30 | txt | 散文 | 连接词:0 / 开头结尾:0 |

### PyCodes/test

共 1 篇 · 平均 52 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 52 | 2 | 中度 AI 味 | txt_RW.txt | 29 | txt | 英文 | 长度规律:99 / 连接词:0 |

### PyCrawler/02_Python基础内容回顾_02

共 1 篇 · 平均 26 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 26 | 15 | 轻微 AI 味 | 第一节-基础知识回顾.md | 15891＊ | md | 散文 | 表达多样性:24 / 连接词:100 |

### PyCrawler/爬虫VIP课程八期直播内容

共 2 篇 · 平均 26 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 26 | 15 | 轻微 AI 味 | 2022_12_28_day01_python基础回顾_上\课件\第一节-基础知识回顾.md | 15914＊ | md | 散文 | 表达多样性:24 / 连接词:100 |
| 26 | 15 | 轻微 AI 味 | 2022_12_30_day02_python基础回顾_下\课件\第一节-基础知识回顾.md | 15891＊ | md | 散文 | 表达多样性:24 / 连接词:100 |

### Studying/微信小程序

共 1 篇 · 平均 52 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 52 | 26 | 中度 AI 味 | rk1093-微信小程序实战：从0到1开发咖啡点餐系统\【免费课程瑞客论坛 www.ruike1.com】微信小程序实战：从0到1开发咖啡点餐系统_文件目录.txt | 1427 | txt | 散文 | 长度规律:100 / 表达多样性:15 |

### Studying/Python

共 17 篇 · 平均 10.6 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 53 | 30 | 中度 AI 味 | Help\5.PythonDjango讲义\C06-Database\TestDatas.md | 1807 | md | 英文 | 长度规律:100 / 表达多样性:20 |
| 39 | 0 | 轻微 AI 味 | Document\List comprehension(列表推导式).docx | 877 | docx | 散文 | 抽象表达:24 / 表达多样性:25 |
| 39 | 5 | 轻微 AI 味 | Help\5.PythonDjango讲义\C06-Database\MySQL_Log.md | 285 | md | 散文 | 长度规律:44 / 连接词:0 |
| 24 | 8 | 轻微 AI 味 | Help\1.Anaconda、jupyter 、pycharm使用教程\小白专用-关于git和Pycharm同步的方法.docx | 689 | docx | 散文 | 表达多样性:20 / 长度规律:6 |
| 20 | 10 | 自然表达 | Document\windows安装python.docx | 3468 | docx | 散文 | 表达多样性:24 / 连接词:60 |
| 4 | 2 | 自然表达 | Help\2.linux\小白专用-Ubuntu虚拟机的安装6.0.docx | 660 | docx | 散文 | 表达多样性:19 / 连接词:7 |
| 2 | 0 | 自然表达 | Document\Ubuntu下deb安装方法.docx | 116 | docx | 散文 | 连接词:100 / 开头结尾:0 |
| 0 | 11 | 自然表达 | Document\python list排序详解.docx | 586 | docx | 散文 | 表达多样性:11 / 虚化限定:25 |
| 0 | 0 | 自然表达 | Lessons\路飞学城_8天高强度Python训练营\__MACOSX\8天高强度Python训练营day5-8天课件\Day 7 Web开发初探\._Day 7 Web开发初探.md | 382 | md | 散文 | 表达多样性:15 / 连接词:0 |
| 0 | 0 | 自然表达 | Document\【酱酱的报名大礼包】欢迎进入专业课\python一键安装神器\【酱酱的神秘礼包】安装教程~.docx | 339 | docx | 散文 | 虚化限定:5 / 连接词:0 |
| 0 | 0 | 自然表达 | Lessons\路飞学城_8天高强度Python训练营\__MACOSX\8天高强度Python训练营day1-4天课件\._路飞学城8天Python集训营2次作业题目要求.md | 259 | md | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | Help\6.Python爬虫案例解析\6.scrapy的安装.docx | 209 | docx | 散文 | 虚化限定:1 / 连接词:0 |
| 0 | 0 | 自然表达 | Help\6.Python爬虫案例解析\5.tesseract识别验证码.docx | 181 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | Document\【酱酱的报名大礼包】欢迎进入专业课\第0关副本\第0个副本.docx | 127 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | Help\史上最全Python笔记.txt | 95 | txt | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | Help\2.linux\开启虚拟机黑屏。虚拟机没有64位解决办法.docx | 92 | docx | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | Document\pip命令.docx | 72 | docx | 散文 | 连接词:0 / 开头结尾:0 |

### Virtual Machines/MyXPsp2EN

共 1 篇 · 平均 43 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 43 | 2 | 中度 AI 味 | 0_LBXreadme.txt | 85 | txt | 散文 | 长度规律:45 / 连接词:0 |

### ZCodeProjects/3Dviz_Hogwarts

共 71 篇 · 平均 22.6 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 59 | 3 | 中度 AI 味 | 设计说明.md | 130 | md | 散文 | 抽象表达:100 / 长度规律:30 |
| 51 | 26 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\reasoning-rule.md | 18022＊ | md | 英文 | 长度规律:100 / 句式重复:48 |
| 50 | 28 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\domain-validation.md | 18142＊ | md | 英文 | 长度规律:100 / 结构模板:32 |
| 49 | 22 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\style-profile.md | 9010 | md | 英文 | 长度规律:93 / 结构模板:32 |
| 49 | 22 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\blueprint.md | 6184 | md | 英文 | 长度规律:90 / 句式重复:72 |
| 49 | 4 | 中度 AI 味 | 设计系统\骨架与关键词.md | 92 | md | 散文 | 长度规律:81 / 结构模板:20 |
| 48 | 18 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\lighting-profile.md | 6393 | md | 英文 | 长度规律:87 / 结构模板:32 |
| 47 | 21 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\abstract-systems-data.md | 6244 | md | 英文 | 长度规律:84 / 结构模板:32 |
| 46 | 17 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\object-archetype.md | 5384 | md | 英文 | 长度规律:77 / 结构模板:32 |
| 46 | 17 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\waves-optics-fields.md | 5034 | md | 英文 | 长度规律:75 / 结构模板:32 |
| 46 | 17 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\theme-profile.md | 4867 | md | 英文 | 长度规律:74 / 结构模板:32 |
| 45 | 17 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\material-profile.md | 5732 | md | 英文 | 长度规律:72 / 结构模板:32 |
| 45 | 21 | 中度 AI 味 | 投稿素材\投稿_AutoClaw创造力挑战第六期_视频创作赛道.docx | 3208 | docx | 散文 | 表达多样性:66 / 抽象表达:22 |
| 44 | 25 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\tool-adapter.md | 8572 | md | 英文 | 长度规律:68 / 结构模板:32 |
| 44 | 16 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\calculus-fields.md | 4878 | md | 英文 | 长度规律:64 / 结构模板:32 |
| 43 | 19 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\linear-algebra.md | 4957 | md | 英文 | 长度规律:59 / 结构模板:32 |
| 42 | 14 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\architecture-interiors.md | 5183 | md | 英文 | 长度规律:57 / 结构模板:32 |
| 42 | 14 | 中度 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\environments-dioramas.md | 4319 | md | 英文 | 长度规律:54 / 结构模板:32 |
| 41 | 0 | 中度 AI 味 | 3dviz-pro-max\SECURITY.md | 1507 | md | 英文 | 长度规律:53 / 虚化限定:13 |
| 40 | 0 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\motion-and-state.md | 2402 | md | 英文 | 长度规律:48 / 虚化限定:13 |
| 39 | 14 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\earth-environment.md | 4013 | md | 英文 | 长度规律:38 / 结构模板:32 |
| 39 | 12 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\output-profile.md | 3764 | md | 英文 | 长度规律:37 / 结构模板:32 |
| 39 | 9 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\characters-motion-art.md | 3049 | md | 英文 | 长度规律:38 / 结构模板:32 |
| 39 | 13 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\molecules-materials.md | 3044 | md | 英文 | 长度规律:41 / 结构模板:32 |
| 39 | 9 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\logic-circuits.md | 2041 | md | 英文 | 长度规律:39 / 结构模板:32 |
| 38 | 16 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\physical-behavior.md | 5271 | md | 英文 | 长度规律:36 / 结构模板:32 |
| 38 | 7 | 轻微 AI 味 | 3dviz-pro-max\CONTRIBUTING.md | 4158 | md | 英文 | 长度规律:38 / 虚化限定:13 |
| 38 | 9 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\interaction-profile.md | 3025 | md | 英文 | 长度规律:34 / 结构模板:32 |
| 37 | 3 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\templates\checklists\visual-anti-slop.md | 4607 | md | 英文 | 长度规律:24 / 表达多样性:15 |
| 33 | 4 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\physical-interaction.md | 6650 | md | 英文 | 长度规律:28 / 结构模板:16 |
| 33 | 12 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\motion-profile.md | 3449 | md | 英文 | 长度规律:27 / 结构模板:32 |
| 28 | 4 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\templates\checklists\inspection-per-frame.md | 4168 | md | 英文 | 长度规律:22 / 虚化限定:13 |
| 28 | 11 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\geometry-profile.md | 3578 | md | 英文 | 长度规律:21 / 结构模板:32 |
| 28 | 0 | 轻微 AI 味 | 3dviz-pro-max\AGENTS.md | 3321 | md | 英文 | 长度规律:22 / 虚化限定:13 |
| 28 | 8 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\inspection-pattern.md | 3215 | md | 英文 | 长度规律:21 / 结构模板:32 |
| 26 | 8 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\operations-logistics.md | 3639 | md | 英文 | 长度规律:19 / 结构模板:32 |
| 26 | 4 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\rigid-mechanics.md | 2439 | md | 英文 | 长度规律:19 / 结构模板:32 |
| 23 | 17 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\templates\docs\design-system.md | 4048 | md | 英文 | 长度规律:19 / 结构模板:16 |
| 23 | 7 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\templates\scaffold-vite-threejs\README.md | 3413 | md | 英文 | 长度规律:17 / 表达多样性:4 |
| 22 | 13 | 轻微 AI 味 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-index.md | 4671 | md | 英文 | 长度规律:15 / 句式重复:48 |
| 15 | 8 | 自然表达 | scene\docs\validation-report.md | 4351 | md | 英文 | 长度规律:15 / 结构模板:32 |
| 12 | 13 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\kits\README.md | 15159 | md | 英文 | 长度规律:16 / 虚化限定:13 |
| 4 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\robotics-control.md | 1934 | md | 英文 | 长度规律:11 / 结构模板:32 |
| 2 | 17 | 自然表达 | 3dviz-pro-max\README.md | 17019＊ | md | 英文 | 表达多样性:14 / 句式重复:24 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\CHANGELOG.md | 17048＊ | md | 英文 | 表达多样性:4 / 结构模板:48 |
| 0 | 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\object-craft.md | 11751 | md | 英文 | 结构模板:16 / 虚化限定:13 |
| 0 | 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\object-reasoning.md | 9862 | md | 英文 | 长度规律:4 / 句式重复:24 |
| 0 | 14 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\SKILL.md | 9357 | md | 英文 | 长度规律:2 / 虚化限定:13 |
| 0 | 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\blender-threejs-handoff.md | 8923 | md | 英文 | 结构模板:16 / 虚化限定:13 |
| 0 | 5 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\lighting-direction-and-scale.md | 4342 | md | 英文 | 虚化限定:13 / 连接词:0 |
| 0 | 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\design-synthesis.md | 4293 | md | 英文 | 虚化限定:13 / 连接词:0 |
| 0 | 16 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\subject-clarity-and-motion.md | 4106 | md | 英文 | 长度规律:6 / 表达多样性:7 |
| 0 | 7 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\reasoning-and-checks.md | 3695 | md | 英文 | 结构模板:16 / 虚化限定:13 |
| 0 | 7 | 自然表达 | scene\docs\design-system.md | 3013 | md | 英文 | 结构模板:34 / 虚化限定:13 |
| 0 | 9 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\anatomy-structures.md | 2818 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\twisty-puzzles.md | 2677 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 16 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\README.md | 2491 | md | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\presentation-profile.md | 2457 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\composition-profile.md | 2384 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\products-assemblies.md | 2273 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\algorithms-data-structures.md | 2207 | md | 英文 | 长度规律:5 / 结构模板:32 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-knowledge\validation-profile.md | 2120 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\physiology-biomechanics.md | 2084 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 7 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\templates\docs\validation-report.md | 2056 | md | 英文 | 表达多样性:9 / 连接词:0 |
| 0 | 4 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\topology-symmetry.md | 2036 | md | 英文 | 长度规律:3 / 结构模板:32 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\astronomy-space.md | 1838 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 0 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\research-and-truth.md | 1761 | md | 英文 | 虚化限定:13 / 连接词:0 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\soft-fluid-thermal.md | 1702 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\spatial-puzzles.md | 1643 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\probability-statistics.md | 1503 | md | 英文 | 结构模板:32 / 虚化限定:13 |
| 0 | 8 | 自然表达 | 3dviz-pro-max\skills\3dviz-pro-max\references\catalog-directions\solid-geometry.md | 1265 | md | 英文 | 结构模板:32 / 虚化限定:13 |

### ZCodeProjects/字语诗图标

共 1 篇 · 平均 53 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 53 | 17 | 中度 AI 味 | 生图.md | 2096 | md | 工程 | 长度规律:100 / 句式重复:24 |

### ZCodeProjects/Across 1000

共 6 篇 · 平均 35.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 48 | 16 | 中度 AI 味 | docs\HANDOFF.md | 3083 | md | 工程 | 抽象表达:97 / 表达多样性:27 |
| 44 | 8 | 中度 AI 味 | AGENTS.md | 3916 | md | 散文 | 表达多样性:46 / 抽象表达:29 |
| 42 | 15 | 中度 AI 味 | design\skins-生成规格.md | 2205 | md | 工程 | 长度规律:34 / 表达多样性:26 |
| 40 | 14 | 轻微 AI 味 | README.md | 1714 | md | 工程 | 表达多样性:64 / 结构模板:24 |
| 39 | 12 | 轻微 AI 味 | design\美术生成规格.md | 3170 | md | 工程 | 表达多样性:55 / 结构模板:48 |
| 0 | 11 | 自然表达 | .zcode\plans\plan-sess_72ce1815-829d-4879-b101-6ffd4d813cce.md | 1529 | md | 工程 | 表达多样性:14 / 结构模板:24 |

### ZCodeProjects/AI Flavor Detector

共 3 篇 · 平均 46.7 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 55 | 12 | 中度 AI 味 | .zcode\plans\plan-sess_5b88fe46-7807-422e-8d39-305201cd9d6e.md | 3332 | md | 工程 | 抽象表达:100 / 表达多样性:49 |
| 45 | 23 | 中度 AI 味 | README.md | 4293 | md | 工程 | 表达多样性:60 / 抽象表达:25 |
| 40 | 38 | 轻微 AI 味 | .zcode\plans\plan-sess_f6b47584-8fd7-4c64-bd2b-c019849ce974.md | 4651 | md | 工程 | 表达多样性:56 / 结构模板:88 |

### ZCodeProjects/assets

共 1 篇 · 平均 0 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 0 | 0 | 自然表达 | README.md | 228 | md | 散文 | 虚化限定:16 / 连接词:0 |

### ZCodeProjects/concept-video

共 6 篇 · 平均 34.7 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 46 | 8 | 中度 AI 味 | 2026-11-11-记忆重写\文档\视频文稿.md | 3793 | md | 工程 | 表达多样性:82 / 结构模板:100 |
| 46 | 9 | 中度 AI 味 | 2026-11-11-单词捞不出来\文档\视频文稿.md | 3253 | md | 工程 | 表达多样性:78 / 结构模板:80 |
| 43 | 4 | 中度 AI 味 | AGENTS.md | 803 | md | 散文 | 抽象表达:32 / 表达多样性:40 |
| 38 | 15 | 轻微 AI 味 | 2026-11-11-记忆重写\文档\调研.md | 4835 | md | 工程 | 表达多样性:41 / 结构模板:98 |
| 35 | 12 | 轻微 AI 味 | 2026-11-11-单词捞不出来\文档\调研.md | 2335 | md | 工程 | 表达多样性:52 / 结构模板:80 |
| 0 | 4 | 自然表达 | research-refs\loftus_text.txt | 45 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/Control Atlas

共 13 篇 · 平均 30.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 43 | 28 | 中度 AI 味 | AGENT.md | 18460＊ | md | 工程 | 表达多样性:42 / 抽象表达:27 |
| 43 | 17 | 中度 AI 味 | docs\UX 参考研究.md | 2487 | md | 工程 | 抽象表达:38 / 表达多样性:32 |
| 41 | 6 | 中度 AI 味 | docs\首次出图验收.md | 1052 | md | 散文 | 抽象表达:25 / 表达多样性:37 |
| 39 | 23 | 轻微 AI 味 | docs\未实现功能与迭代候选.md | 4322 | md | 工程 | 抽象表达:35 / 表达多样性:43 |
| 39 | 12 | 轻微 AI 味 | .zcode\plans\plan-session_6890afd15bd64894bfe9b137d1497dfc.md | 2110 | md | 散文 | 表达多样性:44 / 结构模板:80 |
| 35 | 23 | 轻微 AI 味 | docs\v1.6 工程深化设计（ACAD-E借鉴+QET符号重绘）.md | 12277 | md | 工程 | 表达多样性:26 / 抽象表达:7 |
| 35 | 17 | 轻微 AI 味 | README.md | 1290 | md | 工程 | 抽象表达:31 / 表达多样性:16 |
| 32 | 29 | 轻微 AI 味 | docs\技术架构与开发任务拆解.md | 11541 | md | 工程 | 表达多样性:24 / 结构模板:100 |
| 30 | 17 | 轻微 AI 味 | TROUBLESHOOTING.md | 9203 | md | 工程 | 表达多样性:25 / 结构模板:96 |
| 27 | 4 | 轻微 AI 味 | src\Vendor\netDxf\NOTICE.md | 603 | md | 散文 | 表达多样性:26 / 结构模板:32 |
| 25 | 21 | 轻微 AI 味 | docs\数据库 ER 图与 C# 核心类设计.md | 16160＊ | md | 英文 | 表达多样性:24 / 结构模板:50 |
| 8 | 4 | 自然表达 | .zcode\plans\plan-sess_2dfd1c44-ed17-40dc-a34a-09396e26b110.md | 2552 | md | 散文 | 表达多样性:13 / 结构模板:82 |
| 0 | 0 | 自然表达 | src\Vendor\netDxf\GTE\README.md | 687 | md | 英文 | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/dataease-dev-v2

共 22 篇 · 平均 24.2 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 71 | 20 | 浓厚 AI 味 | docs\use-cases.md | 1817 | md | 散文 | 抽象表达:96 / 长度规律:100 |
| 41 | 4 | 中度 AI 味 | core\core-frontend\README.md | 1337 | md | 英文 | 长度规律:38 / 表达多样性:15 |
| 41 | 0 | 中度 AI 味 | .github\ISSUE_TEMPLATE\question.md | 112 | md | 散文 | 长度规律:54 / 连接词:0 |
| 34 | 6 | 轻微 AI 味 | CODE_OF_CONDUCT.md | 4446 | md | 英文 | 长度规律:30 / 虚化限定:13 |
| 31 | 16 | 轻微 AI 味 | docs\README.zh-Hant.md | 5247 | md | 散文 | 表达多样性:33 / 句式重复:48 |
| 30 | 11 | 轻微 AI 味 | docs\README.ja.md | 3792 | md | 英文 | 表达多样性:30 / 句式重复:48 |
| 30 | 11 | 轻微 AI 味 | docs\README.ko.md | 3644 | md | 英文 | 表达多样性:30 / 句式重复:48 |
| 29 | 12 | 轻微 AI 味 | docs\README.fr.md | 4770 | md | 英文 | 表达多样性:30 / 句式重复:24 |
| 29 | 12 | 轻微 AI 味 | docs\README.es.md | 4604 | md | 英文 | 表达多样性:30 / 结构模板:32 |
| 29 | 16 | 轻微 AI 味 | docs\README.tr.md | 4569 | md | 英文 | 表达多样性:30 / 结构模板:32 |
| 29 | 12 | 轻微 AI 味 | docs\README.pt-br.md | 4532 | md | 英文 | 表达多样性:30 / 结构模板:32 |
| 29 | 7 | 轻微 AI 味 | docs\README.ar.md | 4321 | md | 英文 | 表达多样性:29 / 句式重复:48 |
| 28 | 12 | 轻微 AI 味 | docs\README.de.md | 4811 | md | 英文 | 表达多样性:30 / 句式重复:24 |
| 28 | 12 | 轻微 AI 味 | docs\README.id.md | 4540 | md | 英文 | 表达多样性:30 / 句式重复:24 |
| 28 | 12 | 轻微 AI 味 | docs\README.en.md | 4400 | md | 英文 | 表达多样性:30 / 句式重复:24 |
| 26 | 12 | 轻微 AI 味 | README.md | 6011 | md | 工程 | 表达多样性:26 / 句式重复:24 |
| 0 | 4 | 自然表达 | CONTRIBUTING.md | 1644 | md | 英文 | 表达多样性:6 / 虚化限定:13 |
| 0 | 4 | 自然表达 | .github\PULL_REQUEST_TEMPLATE.md | 340 | md | 英文 | 结构模板:16 / 连接词:0 |
| 0 | 4 | 自然表达 | SECURITY.md | 223 | md | 散文 | 结构模板:16 / 连接词:0 |
| 0 | 4 | 自然表达 | .github\ISSUE_TEMPLATE\bug---.md | 180 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | .github\ISSUE_TEMPLATE\----.md | 136 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | installer\README.md | 120 | md | 散文 | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/Down 1000

共 8 篇 · 平均 35.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 49 | 6 | 中度 AI 味 | AGENTS.md | 492 | md | 散文 | 长度规律:60 / 表达多样性:42 |
| 42 | 20 | 中度 AI 味 | design\美术生成规格.md | 6318 | md | 工程 | 表达多样性:70 / 结构模板:84 |
| 41 | 4 | 中度 AI 味 | dist\assets\art\README.md | 413 | md | 散文 | 长度规律:54 / 结构模板:16 |
| 41 | 4 | 中度 AI 味 | public\assets\art\README.md | 413 | md | 散文 | 长度规律:54 / 结构模板:16 |
| 35 | 19 | 轻微 AI 味 | README.md | 2774 | md | 工程 | 表达多样性:52 / 抽象表达:6 |
| 35 | 19 | 轻微 AI 味 | .zcode\plans\plan-sess_a2606c51-bc81-4e5f-b41d-790541d4299b.md | 1644 | md | 工程 | 表达多样性:37 / 结构模板:86 |
| 29 | 15 | 轻微 AI 味 | docs\HANDOFF.md | 13020 | md | 工程 | 表达多样性:31 / 结构模板:96 |
| 10 | 25 | 自然表达 | docs\superpowers\plans\2026-09-25-down-1000-v1.md | 7867 | md | 工程 | 抽象表达:5 / 结构模板:90 |

### ZCodeProjects/IndustrialAnalytics

共 19 篇 · 平均 36.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 50 | — | 中度 AI 味 | .zcode\pw-report\data\f8049f6bc5999b932048d6ccabbb0470cfeab98f.md | 5734 | md | 工程 | 长度规律:100 / 结构模板:24 |
| 50 | — | 中度 AI 味 | .zcode\pw-report\data\fb5835e891f862cc4bede46d1c6a90b1a987e08b.md | 5734 | md | 工程 | 长度规律:100 / 结构模板:24 |
| 50 | 15 | 中度 AI 味 | docs\安全与加固说明.md | 2839 | md | 工程 | 表达多样性:58 / 长度规律:33 |
| 44 | 9 | 中度 AI 味 | docs\ui-redesign\README.md | 1484 | md | 散文 | 长度规律:65 / 结构模板:32 |
| 42 | 8 | 中度 AI 味 | docs\演示指南.md | 2788 | md | 散文 | 表达多样性:69 / 结构模板:82 |
| 41 | 12 | 中度 AI 味 | docs\对标twin-data-collector分析与复刻路线图.md | 9763 | md | 工程 | 表达多样性:65 / 结构模板:96 |
| 41 | 27 | 中度 AI 味 | 部署说明.md | 6771 | md | 工程 | 表达多样性:51 / 抽象表达:13 |
| 41 | 18 | 中度 AI 味 | docs\回归自动化报告_2026-10-03.md | 5942 | md | 工程 | 表达多样性:43 / 抽象表达:18 |
| 41 | 25 | 中度 AI 味 | deliver\IndustrialAnalytics\操作使用说明.md | 5211 | md | 工程 | 表达多样性:57 / 长度规律:7 |
| 41 | 25 | 中度 AI 味 | 操作使用说明.md | 5211 | md | 工程 | 表达多样性:57 / 长度规律:7 |
| 40 | 22 | 轻微 AI 味 | .zcode\plans\plan-sess_01bcbb9c-aac5-472b-aa30-973c59d3b82d.md | 5402 | md | 散文 | 抽象表达:32 / 表达多样性:11 |
| 40 | 12 | 轻微 AI 味 | docs\ui-prototype\README.md | 1574 | md | 工程 | 表达多样性:56 / 抽象表达:4 |
| 37 | 26 | 轻微 AI 味 | docs\代码审计4_codeguardian.md | 17496＊ | md | 工程 | 表达多样性:32 / 抽象表达:6 |
| 36 | 17 | 轻微 AI 味 | docs\产品定位与路线图_v1.md | 3801 | md | 工程 | 表达多样性:40 / 结构模板:88 |
| 32 | 28 | 轻微 AI 味 | docs\回归测试清单.md | 17738＊ | md | 散文 | 表达多样性:28 / 结构模板:100 |
| 28 | 4 | 轻微 AI 味 | .zcode\plans\plan-sess_8e9b4f0f-5247-49d3-a5f8-17505c9a1287.md | 587 | md | 散文 | 表达多样性:30 / 结构模板:34 |
| 22 | 25 | 轻微 AI 味 | README.md | 11725 | md | 工程 | 表达多样性:18 / 结构模板:90 |
| 17 | 23 | 自然表达 | .zcode\plans\plan-sess_1f3c13c8-8b40-4307-bac8-e29253574476.md | 916 | md | 散文 | 表达多样性:26 / 虚化限定:7 |
| 0 | 19 | 自然表达 | docs\superpowers\plans\2026-08-29-m0-domain-simulation-calculation.md | 4589 | md | 工程 | 结构模板:50 / 虚化限定:20 |

### ZCodeProjects/Indux

共 3 篇 · 平均 23.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 40 | — | 轻微 AI 味 | docs\离线工控工具集 PRD.md | 4138 | md | 工程 | 表达多样性:53 / 结构模板:86 |
| 30 | — | 轻微 AI 味 | docs\技术设计文档 TDD.md | 6821 | md | 工程 | 表达多样性:24 / 结构模板:100 |
| 0 | — | 自然表达 | .zcode\plans\plan-sess_4291a254-2fa8-41ba-b673-e67444c468c5.md | 4533 | md | 工程 | 结构模板:36 / 虚化限定:34 |

### ZCodeProjects/LitGraph

共 204 篇 · 平均 38.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 53 | 5 | 中度 AI 味 | pipeline\litgraph.egg-info\requires.txt | 69 | txt | 英文 | 长度规律:100 / 连接词:0 |
| 50 | 0 | 中度 AI 味 | .kilo\worktrees\freezing-woolen\web\README.md | 1117 | md | 英文 | 长度规律:100 / 结构模板:16 |
| 50 | 0 | 中度 AI 味 | web\README.md | 1117 | md | 英文 | 长度规律:100 / 结构模板:16 |
| 50 | 5 | 中度 AI 味 | pipeline\.pytest_cache\README.md | 259 | md | 英文 | 长度规律:100 / 连接词:0 |
| 43 | 6 | 中度 AI 味 | .kilo\worktrees\freezing-woolen\.zcode\plans\plan-sess_e62aa934-e78b-40b8-acae-54522a42d721.md | 931 | md | 散文 | 抽象表达:43 / 长度规律:15 |
| 43 | 6 | 中度 AI 味 | .zcode\plans\plan-sess_e62aa934-e78b-40b8-acae-54522a42d721.md | 931 | md | 散文 | 抽象表达:43 / 长度规律:15 |
| 41 | 13 | 中度 AI 味 | pipeline\runs\chapters\b4c32.txt | 3297 | txt | 散文 | 表达多样性:74 / 结构模板:32 |
| 40 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b5c13.txt | 17526 | txt | 散文 | 表达多样性:85 / 连接词:58 |
| 40 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c31.txt | 15003 | txt | 散文 | 表达多样性:85 / 句式重复:72 |
| 40 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c37.txt | 14796 | txt | 对话 | 表达多样性:85 / 句式重复:96 |
| 40 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c23.txt | 14711 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 40 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c31.txt | 14465 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 40 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b3c6.txt | 13218 | txt | 散文 | 表达多样性:85 / 结构模板:68 |
| 40 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b7c24.txt | 12048 | txt | 散文 | 表达多样性:85 / 结构模板:66 |
| 40 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b6c5.txt | 11732 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 40 | 29 | 轻微 AI 味 | pipeline\runs\chapters\b6c20.txt | 10944 | txt | 散文 | 表达多样性:85 / 句式重复:72 |
| 40 | 23 | 轻微 AI 味 | pipeline\runs\chapters\b7c22.txt | 10596 | txt | 散文 | 表达多样性:85 / 连接词:65 |
| 40 | 27 | 轻微 AI 味 | pipeline\runs\chapters\b6c29.txt | 10502 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 40 | 29 | 轻微 AI 味 | pipeline\runs\chapters\b7c35.txt | 9249 | txt | 散文 | 表达多样性:84 / 结构模板:68 |
| 40 | 27 | 轻微 AI 味 | pipeline\runs\chapters\b7c21.txt | 8543 | txt | 散文 | 表达多样性:85 / 连接词:57 |
| 40 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b3c13.txt | 8099 | txt | 散文 | 表达多样性:83 / 抽象表达:7 |
| 40 | 27 | 轻微 AI 味 | pipeline\runs\chapters\b7c34.txt | 6756 | txt | 散文 | 表达多样性:81 / 抽象表达:4 |
| 40 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c2.txt | 5378 | txt | 散文 | 表达多样性:66 / 结构模板:34 |
| 40 | 23 | 轻微 AI 味 | pipeline\runs\chapters\b7c27.txt | 4602 | txt | 散文 | 表达多样性:86 / 连接词:100 |
| 39 | 23 | 轻微 AI 味 | pipeline\runs\chapters\b4c23.txt | 16151 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 39 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b5c28.txt | 16037 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c26.txt | 15258 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b7c33.txt | 15228 | txt | 散文 | 表达多样性:85 / 结构模板:66 |
| 39 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b5c27.txt | 14850 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c35.txt | 14818 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b4c9.txt | 14649 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b5c6.txt | 13998 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c27.txt | 13939 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c15.txt | 13816 | txt | 散文 | 表达多样性:85 / 结构模板:48 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c18.txt | 13394 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b1c16.txt | 13358 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b6c7.txt | 13328 | txt | 散文 | 表达多样性:85 / 结构模板:66 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c26.txt | 13321 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c22.txt | 13122 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c5.txt | 13095 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b7c7.txt | 12541 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b7c15.txt | 12504 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b4c24.txt | 12458 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b5c2.txt | 12410 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b6c26.txt | 12352 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c36.txt | 12319 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c6.txt | 12308 | txt | 散文 | 表达多样性:85 / 结构模板:68 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c6.txt | 12111 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b4c16.txt | 12107 | txt | 散文 | 表达多样性:85 / 结构模板:66 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b2c11.txt | 12056 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b5c23.txt | 11999 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b5c32.txt | 11999 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b6c10.txt | 11998 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c11.txt | 11917 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b6c9.txt | 11879 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b6c6.txt | 11775 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b2c16.txt | 11592 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b7c10.txt | 11565 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b2c17.txt | 11504 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 16 | 轻微 AI 味 | pipeline\runs\chapters\b5c4.txt | 11473 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c30.txt | 11367 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c5.txt | 11309 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c18.txt | 11259 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c19.txt | 11257 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b4c21.txt | 11254 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c17.txt | 11186 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b4c25.txt | 11068 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b2c13.txt | 11013 | txt | 散文 | 表达多样性:81 / 结构模板:50 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b5c19.txt | 10990 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b1c12.txt | 10934 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b4c12.txt | 10934 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b6c13.txt | 10892 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b4c7.txt | 10843 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b2c10.txt | 10728 | txt | 散文 | 表达多样性:85 / 结构模板:48 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c3.txt | 10654 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b6c16.txt | 10576 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b2c9.txt | 10561 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b6c19.txt | 10459 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b6c11.txt | 10268 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c15.txt | 10258 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b1c15.txt | 10247 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b6c15.txt | 10185 | txt | 散文 | 表达多样性:85 / 结构模板:48 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c13.txt | 10156 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c35.txt | 10107 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b3c4.txt | 10051 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b3c14.txt | 10035 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b1c9.txt | 10010 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b3c9.txt | 9998 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b6c22.txt | 9946 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b3c8.txt | 9910 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b6c2.txt | 9814 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b7c11.txt | 9724 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 12 | 轻微 AI 味 | pipeline\runs\chapters\b6c1.txt | 9571 | txt | 散文 | 表达多样性:85 / 结构模板:48 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b6c21.txt | 9559 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b6c25.txt | 9555 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c30.txt | 9472 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b3c12.txt | 9418 | txt | 散文 | 表达多样性:85 / 连接词:59 |
| 39 | 11 | 轻微 AI 味 | pipeline\runs\chapters\b6c27.txt | 9238 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 28 | 轻微 AI 味 | pipeline\runs\chapters\b2c8.txt | 9234 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b7c17.txt | 9192 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b2c15.txt | 9048 | txt | 散文 | 表达多样性:84 / 结构模板:32 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b4c22.txt | 9013 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b6c3.txt | 8829 | txt | 散文 | 表达多样性:82 / 结构模板:68 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b3c7.txt | 8727 | txt | 散文 | 表达多样性:85 / 结构模板:68 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c7.txt | 8694 | txt | 散文 | 表达多样性:82 / 结构模板:58 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c29.txt | 8606 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b3c3.txt | 8547 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c8.txt | 8493 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b1c10.txt | 8462 | txt | 散文 | 表达多样性:81 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c16.txt | 8368 | txt | 散文 | 表达多样性:83 / 结构模板:66 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b7c28.txt | 8347 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 23 | 轻微 AI 味 | pipeline\runs\chapters\b2c7.txt | 8330 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c17.txt | 8260 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c6.txt | 8252 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b6c8.txt | 8193 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b4c13.txt | 8093 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 11 | 轻微 AI 味 | pipeline\runs\chapters\b4c1.txt | 7964 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b2c14.txt | 7920 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c3.txt | 7914 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b7c25.txt | 7788 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b4c29.txt | 7758 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 11 | 轻微 AI 味 | pipeline\runs\chapters\b7c20.txt | 7740 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c9.txt | 7615 | txt | 散文 | 表达多样性:85 / 结构模板:68 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b4c5.txt | 7545 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b3c2.txt | 7531 | txt | 散文 | 表达多样性:83 / 结构模板:50 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c17.txt | 7520 | txt | 散文 | 表达多样性:85 / 句式重复:48 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b5c33.txt | 7361 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c36.txt | 7276 | txt | 散文 | 表达多样性:87 / 结构模板:32 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c33.txt | 7247 | txt | 散文 | 表达多样性:82 / 结构模板:52 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c14.txt | 7117 | txt | 散文 | 表达多样性:85 / 结构模板:68 |
| 39 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c4.txt | 7048 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b3c19.txt | 7026 | txt | 散文 | 表达多样性:85 / 连接词:37 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b1c11.txt | 6830 | txt | 散文 | 表达多样性:84 / 结构模板:32 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b1c14.txt | 6722 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b4c11.txt | 6687 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c10.txt | 6553 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b6c28.txt | 6374 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 12 | 轻微 AI 味 | pipeline\runs\chapters\b1c13.txt | 6277 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b7c3.txt | 6189 | txt | 散文 | 表达多样性:85 / 结构模板:56 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c3.txt | 6110 | txt | 散文 | 表达多样性:83 / 结构模板:52 |
| 39 | 16 | 轻微 AI 味 | pipeline\runs\chapters\b7c18.txt | 6090 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b4c4.txt | 6082 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 11 | 轻微 AI 味 | pipeline\runs\chapters\b7c1.txt | 6067 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b3c20.txt | 6051 | txt | 散文 | 表达多样性:86 / 结构模板:32 |
| 39 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c2.txt | 5223 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 39 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c6.txt | 4883 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 39 | 16 | 轻微 AI 味 | pipeline\runs\chapters\b4c34.txt | 4862 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 39 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b2c1.txt | 4539 | txt | 散文 | 表达多样性:83 / 结构模板:52 |
| 39 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b3c18.txt | 3997 | txt | 散文 | 表达多样性:82 / 连接词:63 |
| 38 | 12 | 轻微 AI 味 | pipeline\runs\chapters\b4c8.txt | 11825 | txt | 散文 | 表达多样性:80 / 结构模板:50 |
| 38 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c32.txt | 10358 | txt | 散文 | 表达多样性:80 / 结构模板:52 |
| 38 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c15.txt | 10111 | txt | 散文 | 表达多样性:81 / 结构模板:68 |
| 38 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c4.txt | 9854 | txt | 散文 | 表达多样性:79 / 结构模板:56 |
| 38 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b1c3.txt | 7207 | txt | 散文 | 表达多样性:80 / 结构模板:52 |
| 38 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b1c2.txt | 6411 | txt | 散文 | 表达多样性:77 / 结构模板:52 |
| 37 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b1c8.txt | 5882 | txt | 散文 | 表达多样性:69 / 结构模板:32 |
| 36 | 24 | 轻微 AI 味 | .kilo\worktrees\freezing-woolen\哈利波特完整系列.txt | 18408＊ | txt | 散文 | 表达多样性:84 / 结构模板:58 |
| 36 | 24 | 轻微 AI 味 | 哈利波特完整系列.txt | 18408＊ | txt | 散文 | 表达多样性:84 / 结构模板:58 |
| 36 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b7c36.txt | 18004 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 36 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c12.txt | 17030 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 36 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c9.txt | 16470 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 36 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b5c14.txt | 15854 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b5c30.txt | 15172 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b4c28.txt | 14660 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c20.txt | 14164 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 36 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b5c29.txt | 13935 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c31.txt | 13569 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 36 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b3c10.txt | 13018 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b5c24.txt | 12941 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 36 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b6c14.txt | 12907 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c5.txt | 12827 | txt | 散文 | 表达多样性:85 / 结构模板:68 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c25.txt | 12271 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 19 | 轻微 AI 味 | pipeline\runs\chapters\b6c30.txt | 12183 | txt | 散文 | 表达多样性:84 / 结构模板:56 |
| 36 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c26.txt | 11988 | txt | 散文 | 表达多样性:85 / 连接词:52 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c4.txt | 11959 | txt | 散文 | 表达多样性:85 / 结构模板:88 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c10.txt | 11891 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 36 | 23 | 轻微 AI 味 | pipeline\runs\chapters\b5c21.txt | 11839 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 36 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c16.txt | 11659 | txt | 散文 | 表达多样性:85 / 连接词:32 |
| 36 | 24 | 轻微 AI 味 | pipeline\runs\chapters\b5c1.txt | 11361 | txt | 散文 | 表达多样性:85 / 结构模板:66 |
| 36 | 27 | 轻微 AI 味 | pipeline\runs\chapters\b5c5.txt | 11206 | txt | 散文 | 表达多样性:85 / 结构模板:58 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c18.txt | 11069 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 16 | 轻微 AI 味 | pipeline\runs\chapters\b6c17.txt | 10877 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 23 | 轻微 AI 味 | pipeline\runs\chapters\b7c12.txt | 10738 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c12.txt | 10720 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b2c4.txt | 10705 | txt | 散文 | 表达多样性:84 / 结构模板:52 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b3c11.txt | 10296 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b6c24.txt | 9825 | txt | 散文 | 表达多样性:85 / 句式重复:48 |
| 36 | 15 | 轻微 AI 味 | pipeline\runs\chapters\b3c22.txt | 9723 | txt | 散文 | 表达多样性:85 / 结构模板:52 |
| 36 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b5c34.txt | 9569 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c5.txt | 9450 | txt | 散文 | 表达多样性:83 / 结构模板:54 |
| 36 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b2c18.txt | 9210 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 36 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b1c1.txt | 8535 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 36 | 20 | 轻微 AI 味 | pipeline\runs\chapters\b3c16.txt | 7797 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 36 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c2.txt | 7313 | txt | 散文 | 表达多样性:63 / 连接词:56 |
| 36 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b3c1.txt | 6356 | txt | 散文 | 表达多样性:60 / 结构模板:50 |
| 35 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b4c19.txt | 12808 | txt | 散文 | 表达多样性:85 / 结构模板:50 |
| 35 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b7c8.txt | 12124 | txt | 散文 | 表达多样性:85 / 结构模板:70 |
| 35 | 27 | 轻微 AI 味 | pipeline\runs\chapters\b4c14.txt | 9613 | txt | 散文 | 表达多样性:85 / 结构模板:54 |
| 35 | 13 | 轻微 AI 味 | pipeline\runs\chapters\b6c23.txt | 9501 | txt | 散文 | 表达多样性:85 / 结构模板:66 |
| 35 | 21 | 轻微 AI 味 | pipeline\runs\chapters\b5c7.txt | 9201 | txt | 散文 | 表达多样性:80 / 结构模板:54 |
| 33 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b5c38.txt | 16504 | txt | 散文 | 表达多样性:85 / 结构模板:66 |
| 33 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b4c37.txt | 11657 | txt | 散文 | 表达多样性:85 / 结构模板:68 |
| 32 | 17 | 轻微 AI 味 | pipeline\runs\chapters\b2c12.txt | 11080 | txt | 散文 | 表达多样性:85 / 结构模板:32 |
| 31 | 25 | 轻微 AI 味 | pipeline\runs\chapters\b1c17.txt | 12960 | txt | 散文 | 表达多样性:85 / 结构模板:52 |

### ZCodeProjects/mw-concept-video-repo

共 4 篇 · 平均 40.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 61 | 20 | 浓厚 AI 味 | examples\introvert\文档\视频文稿.md | 2435 | md | 工程 | 长度规律:100 / 表达多样性:55 |
| 50 | 8 | 中度 AI 味 | references\visuals.md | 1977 | md | 工程 | 长度规律:66 / 表达多样性:38 |
| 25 | 15 | 轻微 AI 味 | examples\introvert\文档\调研.md | 3667 | md | 散文 | 表达多样性:16 / 抽象表达:6 |
| 25 | 17 | 轻微 AI 味 | references\music.md | 1753 | md | 工程 | 表达多样性:26 / 结构模板:39 |

### ZCodeProjects/OpenSCADA

共 39 篇 · 平均 42.2 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 61 | 11 | 浓厚 AI 味 | docs\实测报告-M6.3-ModbusTCP.md | 1421 | md | 工程 | 抽象表达:100 / 表达多样性:58 |
| 58 | 9 | 中度 AI 味 | docs\superpowers\plans\2026-09-27-m6-0-cleanup.md | 1905 | md | 散文 | 抽象表达:100 / 表达多样性:51 |
| 58 | 11 | 中度 AI 味 | docs\superpowers\plans\2026-09-27-m6-3-device-test.md | 704 | md | 散文 | 抽象表达:100 / 表达多样性:55 |
| 55 | 22 | 中度 AI 味 | docs\TDD V1.0.md | 8304 | md | 工程 | 抽象表达:100 / 表达多样性:26 |
| 55 | 28 | 中度 AI 味 | docs\代码审计报告 2026-09-07.md | 3179 | md | 工程 | 抽象表达:100 / 表达多样性:33 |
| 52 | 22 | 中度 AI 味 | docs\superpowers\plans\2026-09-10-m5-1-views-hardening.md | 5528 | md | 工程 | 抽象表达:73 / 表达多样性:44 |
| 50 | 29 | 中度 AI 味 | README.md | 6355 | md | 工程 | 抽象表达:55 / 表达多样性:54 |
| 50 | 0 | 中度 AI 味 | client\README.md | 1154 | md | 英文 | 长度规律:100 / 结构模板:16 |
| 48 | 8 | 中度 AI 味 | .zcode\plans\plan-sess_77cc8556-dc1d-45fa-b4ec-d7ade85e2c72.md | 1456 | md | 散文 | 表达多样性:68 / 抽象表达:36 |
| 48 | 9 | 中度 AI 味 | docs\superpowers\plans\2026-09-28-m6-5-point-table.md | 1049 | md | 散文 | 抽象表达:71 / 表达多样性:20 |
| 47 | 12 | 中度 AI 味 | docs\superpowers\plans\2026-10-15-m8-theme-controls.md | 1820 | md | 散文 | 长度规律:41 / 抽象表达:25 |
| 47 | 9 | 中度 AI 味 | docs\superpowers\plans\2026-10-15-m7-alarm-history-db.md | 1478 | md | 散文 | 抽象表达:52 / 表达多样性:40 |
| 45 | 25 | 中度 AI 味 | AGENTS.md | 17927＊ | md | 工程 | 抽象表达:49 / 表达多样性:20 |
| 45 | 12 | 中度 AI 味 | docs\superpowers\plans\2026-09-25-m5-4-config-loop.md | 4364 | md | 散文 | 抽象表达:56 / 表达多样性:15 |
| 44 | 29 | 中度 AI 味 | docs\部署运维手册.md | 15200 | md | 工程 | 表达多样性:44 / 抽象表达:29 |
| 44 | 25 | 中度 AI 味 | docs\superpowers\plans\2026-09-07-audit-remediation.md | 9190 | md | 散文 | 抽象表达:41 / 表达多样性:31 |
| 43 | 25 | 中度 AI 味 | docs\功能使用指南.md | 12139 | md | 工程 | 表达多样性:70 / 结构模板:100 |
| 43 | 10 | 中度 AI 味 | docs\superpowers\plans\2026-09-25-m5-3-editor-advanced.md | 4374 | md | 散文 | 抽象表达:39 / 表达多样性:25 |
| 42 | 25 | 中度 AI 味 | docs\开发文档 V1.0.md | 17204＊ | md | 工程 | 抽象表达:29 / 表达多样性:28 |
| 42 | 12 | 中度 AI 味 | docs\superpowers\plans\2026-10-17-m9-s7-protocol.md | 1955 | md | 散文 | 抽象表达:31 / 表达多样性:28 |
| 42 | 4 | 中度 AI 味 | docs\superpowers\plans\2026-09-28-m6-4-perf.md | 957 | md | 散文 | 抽象表达:28 / 表达多样性:35 |
| 41 | 12 | 中度 AI 味 | docs\superpowers\plans\2026-09-09-m3-2-mqtt.md | 5342 | md | 散文 | 抽象表达:33 / 表达多样性:17 |
| 41 | 17 | 中度 AI 味 | docs\superpowers\plans\2026-09-26-m5-7-security.md | 2419 | md | 散文 | 表达多样性:43 / 抽象表达:17 |
| 40 | 17 | 轻微 AI 味 | docs\superpowers\plans\2026-09-06-m2-1-react-scaffold.md | 7858 | md | 工程 | 抽象表达:41 / 结构模板:36 |
| 40 | 12 | 轻微 AI 味 | docs\superpowers\plans\2026-09-27-m6-2-docker.md | 1790 | md | 散文 | 抽象表达:27 / 表达多样性:21 |
| 39 | 16 | 轻微 AI 味 | docs\性能基线-M6.4.md | 7556 | md | 散文 | 表达多样性:50 / 抽象表达:30 |
| 39 | 16 | 轻微 AI 味 | docs\superpowers\plans\2026-09-24-m5-2-editor.md | 4275 | md | 散文 | 表达多样性:30 / 抽象表达:16 |
| 39 | 19 | 轻微 AI 味 | docs\superpowers\plans\2026-09-26-m5-5-user-roles.md | 4229 | md | 散文 | 抽象表达:24 / 表达多样性:21 |
| 39 | 16 | 轻微 AI 味 | bench\README.md | 4131 | md | 工程 | 表达多样性:57 / 虚化限定:32 |
| 39 | 12 | 轻微 AI 味 | .zcode\plans\plan-sess_c625e4cc-9c39-4357-b776-f136a0f2075a.md | 2675 | md | 散文 | 抽象表达:19 / 表达多样性:20 |
| 38 | 25 | 轻微 AI 味 | docs\审计报告 2026-09-29-CodeGuardian.md | 17666＊ | md | 工程 | 表达多样性:22 / 抽象表达:13 |
| 38 | 8 | 轻微 AI 味 | docs\superpowers\plans\2026-09-27-m5-8-notify-report.md | 2888 | md | 散文 | 表达多样性:29 / 抽象表达:11 |
| 36 | 12 | 轻微 AI 味 | docs\superpowers\plans\2026-09-09-m3-3-opcua-config.md | 7180 | md | 散文 | 抽象表达:21 / 表达多样性:11 |
| 35 | 12 | 轻微 AI 味 | docs\superpowers\plans\2026-09-07-m3-1-datasource-modbus.md | 3374 | md | 散文 | 抽象表达:25 / 表达多样性:5 |
| 32 | 15 | 轻微 AI 味 | docs\superpowers\plans\2026-09-27-m6-1-email-report.md | 2134 | md | 散文 | 表达多样性:26 / 抽象表达:4 |
| 31 | 12 | 轻微 AI 味 | docs\superpowers\plans\2026-09-07-m2-4-views.md | 4178 | md | 散文 | 表达多样性:35 / 结构模板:48 |
| 24 | 10 | 轻微 AI 味 | docs\superpowers\plans\2026-09-10-m4-hardening.md | 4679 | md | 散文 | 表达多样性:20 / 结构模板:64 |
| 19 | 15 | 自然表达 | docs\superpowers\plans\2026-09-26-m5-6-editor-minor.md | 2910 | md | 散文 | 表达多样性:20 / 结构模板:64 |
| 15 | 11 | 自然表达 | docs\superpowers\plans\2026-09-07-phase2-cleanup.md | 5756 | md | 工程 | 表达多样性:21 / 结构模板:36 |

### ZCodeProjects/StrongholdClash

共 8 篇 · 平均 42.5 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 67 | 26 | 浓厚 AI 味 | README.md | 1436 | md | 工程 | 抽象表达:100 / 长度规律:61 |
| 51 | 12 | 中度 AI 味 | Gate1记录表.md | 3792 | md | 工程 | 表达多样性:85 / 抽象表达:40 |
| 42 | 11 | 中度 AI 味 | Gate2记录表.md | 3376 | md | 工程 | 表达多样性:74 / 结构模板:80 |
| 41 | 27 | 中度 AI 味 | 开发路线图.md | 5085 | md | 工程 | 表达多样性:64 / 结构模板:100 |
| 41 | 16 | 中度 AI 味 | .zcode\plans\plan-sess_a9c46862-7e59-42d6-acf2-9d7ff56dc7a6.md | 2300 | md | 散文 | 表达多样性:53 / 抽象表达:10 |
| 40 | 24 | 轻微 AI 味 | 数值配置表.md | 16300＊ | md | 工程 | 表达多样性:55 / 结构模板:100 |
| 40 | 12 | 轻微 AI 味 | AGENTS.md | 2661 | md | 工程 | 抽象表达:22 / 表达多样性:28 |
| 18 | 8 | 自然表达 | .zcode\plans\plan-sess_78547812-9cc0-4bd4-8af1-ad8e5a004534.md | 1498 | md | 散文 | 抽象表达:10 / 表达多样性:8 |

### ZCodeProjects/Survival

共 3 篇 · 平均 28 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 44 | 16 | 中度 AI 味 | prototype\README.md | 2756 | md | 工程 | 表达多样性:75 / 抽象表达:10 |
| 40 | 12 | 轻微 AI 味 | .zcode\plans\plan-session_e18ee1e1fac02d15e52d7086c3973135.md | 1171 | md | 散文 | 表达多样性:64 / 结构模板:68 |
| 0 | 8 | 自然表达 | CONTEXT.md | 1325 | md | 散文 | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/SWEMap

共 17 篇 · 平均 43.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 60 | 14 | 中度 AI 味 | docs\phase8-qa-report.md | 3408 | md | 工程 | 抽象表达:100 / 表达多样性:66 |
| 56 | 26 | 中度 AI 味 | final\RELEASE-NOTES.md | 3719 | md | 工程 | 抽象表达:77 / 表达多样性:69 |
| 53 | 28 | 中度 AI 味 | docs\phase-plan.md | 9541 | md | 工程 | 抽象表达:83 / 表达多样性:36 |
| 53 | 18 | 中度 AI 味 | research\00-summary.md | 2500 | md | 工程 | 抽象表达:65 / 表达多样性:68 |
| 51 | 5 | 中度 AI 味 | docs\phase3-batch1-review.md | 1547 | md | 工程 | 抽象表达:54 / 表达多样性:40 |
| 46 | 16 | 中度 AI 味 | .zcode\plans\plan-sess_d18ceb03-2371-4dbc-b4ae-bfbdf9f4bbbc.md | 1527 | md | 散文 | 抽象表达:37 / 表达多样性:54 |
| 45 | 24 | 中度 AI 味 | research\05-h5-analysis.md | 3700 | md | 工程 | 抽象表达:33 / 表达多样性:45 |
| 42 | 9 | 中度 AI 味 | .zcode\plans\plan-sess_b44d7ccd-5ba6-45bc-9101-a2f94d7b29f6.md | 1003 | md | 散文 | 抽象表达:40 / 表达多样性:57 |
| 40 | 13 | 轻微 AI 味 | research\06-stack-combinations.md | 5657 | md | 工程 | 表达多样性:33 / 抽象表达:21 |
| 40 | 21 | 轻微 AI 味 | research\03-wechat-miniapp-analysis.md | 5226 | md | 工程 | 表达多样性:33 / 抽象表达:16 |
| 40 | 6 | 轻微 AI 味 | docs\phase3-batch2-review.md | 1865 | md | 工程 | 抽象表达:30 / 表达多样性:14 |
| 39 | 29 | 轻微 AI 味 | README.md | 4698 | md | 工程 | 长度规律:27 / 表达多样性:11 |
| 38 | 18 | 轻微 AI 味 | research\01-project-database.md | 5392 | md | 散文 | 表达多样性:50 / 结构模板:48 |
| 38 | 25 | 轻微 AI 味 | research\04-wechat-game-analysis.md | 3839 | md | 工程 | 表达多样性:43 / 结构模板:100 |
| 36 | 24 | 轻微 AI 味 | HANDOFF.md | 3561 | md | 工程 | 表达多样性:33 / 抽象表达:22 |
| 34 | 13 | 轻微 AI 味 | content\schema.md | 5765 | md | 工程 | 表达多样性:26 / 结构模板:100 |
| 25 | 20 | 轻微 AI 味 | research\02-web-project-analysis.md | 6256 | md | 散文 | 表达多样性:22 / 结构模板:64 |

### ZCodeProjects/tab-recorder

共 25 篇 · 平均 29.1 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 80 | 10 | 浓厚 AI 味 | README.md | 1172 | md | 工程 | 抽象表达:100 / 长度规律:78 |
| 50 | 9 | 中度 AI 味 | .diag-bili-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\main\assets\res\GlossaryTemplate.txt | 57 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 50 | 9 | 中度 AI 味 | .diag-bili-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\side-panel\assets\res\GlossaryTemplate.txt | 57 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 50 | 9 | 中度 AI 味 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\main\assets\res\GlossaryTemplate.txt | 57 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 50 | 9 | 中度 AI 味 | .diag-profile\Default\Extensions\eeebhkdldehjoidiochkpdpbeefdkill\26.10.1_0\side-panel\assets\res\GlossaryTemplate.txt | 57 | txt | 散文 | 长度规律:100 / 连接词:0 |
| 47 | 8 | 中度 AI 味 | legacy-v1\docs\luffycity-recon.md | 1111 | md | 散文 | 长度规律:67 / 表达多样性:23 |
| 45 | 25 | 中度 AI 味 | docs\PRD.md | 8567 | md | 工程 | 表达多样性:62 / 抽象表达:41 |
| 43 | 25 | 中度 AI 味 | legacy-v1\README.md | 4894 | md | 工程 | 表达多样性:70 / 抽象表达:9 |
| 43 | 12 | 中度 AI 味 | .zcode\plans\plan-sess_95d80701-4947-4064-aa89-5050a7bed056.md | 1426 | md | 散文 | 表达多样性:56 / 抽象表达:17 |
| 41 | 21 | 中度 AI 味 | legacy-v1\AGENTS.md | 6252 | md | 工程 | 表达多样性:46 / 抽象表达:12 |
| 38 | 28 | 轻微 AI 味 | docs\TDD.md | 17221＊ | md | 工程 | 表达多样性:26 / 抽象表达:11 |
| 37 | 28 | 轻微 AI 味 | AGENTS.md | 18160＊ | md | 工程 | 表达多样性:44 / 抽象表达:19 |
| 34 | 11 | 轻微 AI 味 | .diag-bili-r3.txt | 858 | txt | 散文 | 表达多样性:40 / 结构模板:32 |
| 33 | 8 | 轻微 AI 味 | .diag-bili-r4.txt | 812 | txt | 散文 | 表达多样性:40 / 结构模板:32 |
| 26 | 12 | 轻微 AI 味 | .diag-pause-regress-out.txt | 1088 | txt | 散文 | 表达多样性:24 / 句式重复:48 |
| 19 | 11 | 自然表达 | .diag-v2813-out.txt | 623 | txt | 散文 | 表达多样性:20 / 句式重复:72 |
| 9 | 0 | 自然表达 | .diag-regression-out.txt | 2479 | txt | 散文 | 表达多样性:20 / 结构模板:16 |
| 9 | 0 | 自然表达 | .diag-v289-out.txt | 1443 | txt | 散文 | 表达多样性:20 / 结构模板:16 |
| 9 | 0 | 自然表达 | .diag-v288-out.txt | 1091 | txt | 散文 | 表达多样性:20 / 结构模板:16 |
| 7 | 0 | 自然表达 | .diag-v287-out.txt | 983 | txt | 散文 | 表达多样性:20 / 结构模板:16 |
| 7 | 0 | 自然表达 | .diag-v2812b-out.txt | 872 | txt | 散文 | 表达多样性:20 / 结构模板:16 |
| 0 | 0 | 自然表达 | .diag-bili-profile\Default\Extensions\iikmkjmpaadaobahmlepeloendndfphd\5.5.1_0\vendor\saveas\LICENSE.md | 908 | md | 英文 | 表达多样性:8 / 连接词:0 |
| 0 | 0 | 自然表达 | .diag-profile\Default\Extensions\iikmkjmpaadaobahmlepeloendndfphd\5.5.1_0\vendor\saveas\LICENSE.md | 908 | md | 英文 | 表达多样性:8 / 连接词:0 |
| 0 | 0 | 自然表达 | .diag-v2810-out.txt | 41 | txt | 英文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | .diag-v2812-out.txt | 11 | txt | 英文 | 连接词:0 / 开头结尾:0 |

### ZCodeProjects/Up 1000

共 10 篇 · 平均 29.2 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 41 | 4 | 中度 AI 味 | .zwork\runs\3543826e\0-研究员.md | 1164 | md | 散文 | 表达多样性:45 / 抽象表达:16 |
| 39 | 19 | 轻微 AI 味 | AGENTS.md | 6256 | md | 工程 | 表达多样性:50 / 结构模板:100 |
| 38 | 12 | 轻微 AI 味 | .zcode\plans\plan-sess_1041126c-4dc7-406b-831b-ad57395267cb.md | 2277 | md | 散文 | 表达多样性:31 / 抽象表达:11 |
| 36 | 12 | 轻微 AI 味 | docs\HANDOFF.md | 6470 | md | 散文 | 表达多样性:50 / 抽象表达:8 |
| 33 | 12 | 轻微 AI 味 | design\skins-生成规格.md | 1419 | md | 工程 | 表达多样性:46 / 长度规律:2 |
| 32 | 20 | 轻微 AI 味 | README.md | 2206 | md | 工程 | 表达多样性:44 / 虚化限定:38 |
| 32 | 8 | 轻微 AI 味 | .zcode\plans\plan-session_77432c5a98711745f503ec6e6e9b8c8c.md | 1879 | md | 散文 | 表达多样性:43 / 结构模板:64 |
| 27 | 13 | 轻微 AI 味 | docs\上架清单.md | 2154 | md | 工程 | 表达多样性:26 / 结构模板:48 |
| 7 | 0 | 自然表达 | dist\assets\README.md | 495 | md | 散文 | 表达多样性:20 / 虚化限定:14 |
| 7 | 0 | 自然表达 | public\assets\README.md | 495 | md | 散文 | 表达多样性:20 / 虚化限定:14 |

### ZCodeProjects/wuling-clash

共 19 篇 · 平均 32.4 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 59 | 13 | 中度 AI 味 | docs\agents\issue-tracker.md | 478 | md | 散文 | 长度规律:100 / 表达多样性:70 |
| 48 | 8 | 中度 AI 味 | .zcode\plans\plan-sess_c8077d9f-de1a-4aeb-ac34-9ef3aeec913d.md | 1963 | md | 工程 | 表达多样性:63 / 长度规律:35 |
| 44 | 27 | 中度 AI 味 | docs\UI替换指南.md | 17024＊ | md | 工程 | 抽象表达:45 / 表达多样性:27 |
| 43 | 20 | 中度 AI 味 | docs\审计报告-2026-09-30.md | 10831 | md | 工程 | 表达多样性:53 / 抽象表达:21 |
| 43 | 21 | 中度 AI 味 | AGENT.md | 7380 | md | 工程 | 抽象表达:30 / 表达多样性:36 |
| 42 | 25 | 中度 AI 味 | docs\技术方案.md | 11904 | md | 工程 | 表达多样性:53 / 抽象表达:14 |
| 42 | 19 | 中度 AI 味 | docs\美术核查报告-2026-11-06.md | 3456 | md | 工程 | 表达多样性:48 / 抽象表达:17 |
| 42 | 10 | 中度 AI 味 | docs\送审清单.md | 2006 | md | 散文 | 表达多样性:60 / 抽象表达:9 |
| 42 | 2 | 中度 AI 味 | UI\01_全屏页面_SVG\README.md | 722 | md | 工程 | 表达多样性:50 / 长度规律:23 |
| 40 | 17 | 轻微 AI 味 | TROUBLESHOOTING.md | 12126 | md | 散文 | 表达多样性:31 / 抽象表达:19 |
| 40 | 15 | 轻微 AI 味 | docs\换机指南.md | 2825 | md | 工程 | 表达多样性:37 / 抽象表达:14 |
| 39 | 29 | 轻微 AI 味 | docs\AI生图操作手册.md | 17477＊ | md | 工程 | 表达多样性:51 / 结构模板:100 |
| 38 | 27 | 轻微 AI 味 | README.md | 2547 | md | 工程 | 表达多样性:32 / 抽象表达:9 |
| 29 | 23 | 轻微 AI 味 | docs\审计报告.md | 9609 | md | 工程 | 表达多样性:33 / 结构模板:82 |
| 25 | 12 | 轻微 AI 味 | .zcode\plans\plan-sess_dd7be221-b4b8-4ebe-9eed-a291a889d5b2.md | 1407 | md | 散文 | 表达多样性:27 / 结构模板:32 |
| 0 | 25 | 自然表达 | docs\superpowers\plans\2026-09-14-project-scaffold.md | 8166 | md | 工程 | 结构模板:50 / 表达多样性:2 |
| 0 | 12 | 自然表达 | docs\superpowers\plans\2026-09-14-m1-vertical-slice.md | 6041 | md | 工程 | 表达多样性:3 / 结构模板:36 |
| 0 | 4 | 自然表达 | UI\09_二版美术\00_style_reference\生成记录.md | 1323 | md | 散文 | 结构模板:16 / 连接词:0 |
| 0 | 0 | 自然表达 | assets\fonts\README.md | 509 | md | 散文 | 表达多样性:12 / 结构模板:32 |

### ZCodeProjects/wuling-clash_UI设计

共 2 篇 · 平均 41 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 42 | 8 | 中度 AI 味 | 99_不合格旧稿_勿用于开发\00_规范与清单\资产清单与尺寸规范.md | 1052 | md | 散文 | 长度规律:27 / 表达多样性:30 |
| 40 | 12 | 轻微 AI 味 | 00_规范与清单\制作规范与尺寸依据.md | 1087 | md | 散文 | 表达多样性:50 / 抽象表达:8 |

### ZCodeProjects/ZiVerse

共 31 篇 · 平均 23.3 分

| 总分 | v1 | 等级 | 文件 | 字符数 | 类型 | 语域 | 突出维度 |
|---:|---:|---|---|---:|---|---|---|
| 53 | 18 | 中度 AI 味 | docs\未来功能规划.md | 84 | md | 散文 | 长度规律:100 / 结构模板:16 |
| 50 | 22 | 中度 AI 味 | scripts\output\dedupe-report.md | 16803＊ | md | 散文 | 长度规律:100 / 结构模板:32 |
| 50 | 0 | 中度 AI 味 | data\idiom-database\README.md | 1047 | md | 散文 | 长度规律:100 / 连接词:0 |
| 49 | 4 | 中度 AI 味 | data\chinese-xinhua\scripts\README.md | 225 | md | 散文 | 长度规律:96 / 结构模板:16 |
| 48 | 4 | 中度 AI 味 | design\prototypes\README.md | 563 | md | 工程 | 长度规律:69 / 表达多样性:26 |
| 43 | 0 | 中度 AI 味 | docs\个人主体合规说明.md | 1625 | md | 工程 | 表达多样性:68 / 抽象表达:11 |
| 42 | 23 | 中度 AI 味 | docs\开发路线图.md | 5994 | md | 工程 | 表达多样性:36 / 抽象表达:22 |
| 41 | 16 | 中度 AI 味 | docs\开发调试指南.md | 7432 | md | 工程 | 表达多样性:70 / 结构模板:80 |
| 40 | 26 | 轻微 AI 味 | docs\挑战题库指南.md | 6106 | md | 工程 | 表达多样性:58 / 结构模板:100 |
| 39 | 11 | 轻微 AI 味 | scripts\data\challenge-gen\sources\README.md | 2317 | md | 工程 | 表达多样性:30 / 长度规律:19 |
| 39 | 8 | 轻微 AI 味 | .zcode\plans\plan-sess_37477501-a45e-492f-83c6-21c8150e3dbb.md | 2094 | md | 散文 | 抽象表达:20 / 表达多样性:21 |
| 37 | 21 | 轻微 AI 味 | .zcode\plans\plan-sess_24b7d7cb-e89a-4b36-9be1-ade0d69e6d35.md | 3969 | md | 工程 | 表达多样性:43 / 结构模板:56 |
| 33 | 4 | 轻微 AI 味 | docs\BGM曲目授权.md | 1277 | md | 工程 | 长度规律:21 / 抽象表达:5 |
| 30 | 7 | 轻微 AI 味 | data\chinese-poetry\README.md | 5691 | md | 散文 | 表达多样性:32 / 句式重复:24 |
| 30 | 18 | 轻微 AI 味 | docs\数据导入指南.md | 3722 | md | 工程 | 表达多样性:27 / 结构模板:80 |
| 30 | 4 | 轻微 AI 味 | data\chinese-poetry\纳兰性德\README.md | 451 | md | 散文 | 表达多样性:30 / 长度规律:6 |
| 18 | 17 | 自然表达 | data\chinese-poetry\宋词\README.md | 2194 | md | 工程 | 表达多样性:26 / 结构模板:12 |
| 17 | 4 | 自然表达 | .zcode\plans\plan-sess_95a4812f-fcce-4825-bfdc-2725f6ceba0e.md | 737 | md | 散文 | 表达多样性:21 / 结构模板:48 |
| 12 | 12 | 自然表达 | data\chinese-poetry\诗经\README.md | 405 | md | 散文 | 表达多样性:21 / 结构模板:34 |
| 9 | 4 | 自然表达 | data\chinese-poetry\四书五经\README.md | 320 | md | 散文 | 长度规律:13 / 句式重复:24 |
| 7 | 0 | 自然表达 | data\chinese-poetry\rank\README.md | 782 | md | 散文 | 表达多样性:12 / 连接词:92 |
| 3 | 16 | 自然表达 | .zcode\plans\plan-sess_07f4aeb9-41c7-41cc-8e66-e3e22e647443.md | 3899 | md | 散文 | 抽象表达:5 / 结构模板:68 |
| 1 | 8 | 自然表达 | scripts\output\challenge-review.md | 17694＊ | md | 散文 | 结构模板:32 / 连接词:0 |
| 0 | 6 | 自然表达 | .zcode\plans\plan-sess_83f7bdc2-1684-4b9c-9935-e8d2f40f85bb.md | 1600 | md | 散文 | 表达多样性:12 / 结构模板:32 |
| 0 | 12 | 自然表达 | data\chinese-poetry\五代诗词\huajianji\README.md | 520 | md | 散文 | 结构模板:34 / 连接词:0 |
| 0 | 11 | 自然表达 | data\chinese-dictionary\character\README.md | 495 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | data\chinese-poetry\strains\README.md | 489 | md | 散文 | 连接词:62 / 开头结尾:0 |
| 0 | 9 | 自然表达 | data\chinese-poetry\水墨唐诗\README.md | 284 | md | 散文 | 结构模板:16 / 连接词:0 |
| 0 | 0 | 自然表达 | data\chinese-poetry\幽梦影\README.md | 226 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | data\chinese-dictionary\idiom\README.md | 140 | md | 散文 | 连接词:0 / 开头结尾:0 |
| 0 | 0 | 自然表达 | data\chinese-dictionary\word\README.md | 137 | md | 散文 | 连接词:0 / 开头结尾:0 |

> ＊ 表示全文超过 2 万字，仅对前 2 万字评分；「—」表示该文件不在 v1 扫描结果中。

## 五、程序生成类与数据/词表类文件汇总（已打分，仅供参考）

以下文件多为软件安装盘说明、Python 依赖元数据、编译产物、设备日志、词库导出、ID 清单等，并非人类写作的散文文档，分数受行结构/词典特征影响较大，无实际文风意义，仅按要求一并列出（全量见 CSV 明细）。

| 类别｜来源 | 数量 | 平均分 |
|---|---:|---:|
| 程序生成类｜软件安装盘目录 | 539 | 23.3 |
| 程序生成类｜游戏数据目录 | 323 | 12.8 |
| 数据/词表类｜短行清单/词表类内容，非散文文档 | 319 | 25.7 |
| 程序生成类｜Next.js 构建产物 | 152 | 12.2 |
| 程序生成类｜游戏数据目录；GB18030 编码 | 128 | 21.2 |
| 程序生成类｜Python 依赖元数据；正文不足 200 字，结果仅供参考 | 126 | 1 |
| 程序生成类｜软件安装盘目录；正文不足 200 字，结果仅供参考 | 125 | 27.2 |
| 程序生成类｜Python 依赖元数据 | 109 | 32.9 |
| 程序生成类｜游戏数据目录；正文不足 200 字，结果仅供参考 | 76 | 12.4 |
| 程序生成类｜编译构建产物 | 66 | 47.8 |
| 程序生成类｜无中文的代码/日志/数据类文本 | 58 | 24.1 |
| 程序生成类｜游戏数据目录；GB18030 编码；正文不足 200 字，结果仅供参考 | 50 | 37.4 |
| 程序生成类｜程序自带说明/日志 | 20 | 26.4 |
| 程序生成类｜程序自带说明/日志；正文不足 200 字，结果仅供参考 | 17 | 12.1 |
| 程序生成类｜软件安装盘目录；GB18030 编码；正文不足 200 字，结果仅供参考 | 17 | 8.2 |
| 程序生成类｜软件安装盘目录；GB18030 编码 | 17 | 11.4 |
| 程序生成类｜无中文的代码/日志/数据类文本；GB18030 编码 | 12 | 7.4 |
| 程序生成类｜软件安装目录；GB18030 编码；正文不足 200 字，结果仅供参考 | 6 | 0 |
| 程序生成类｜软件安装目录 | 6 | 26.7 |
| 程序生成类｜程序自带说明/日志；GB18030 编码 | 6 | 17.7 |
| 程序生成类｜软件/SDK 自带文件 | 4 | 20 |
| 程序生成类｜软件/SDK 自带文件；GB18030 编码 | 3 | 9.3 |
| 数据/词表类｜短行清单/词表类内容，非散文文档；GB18030 编码 | 2 | 45.5 |
| 程序生成类｜软件安装目录；正文不足 200 字，结果仅供参考 | 2 | 0 |
| 程序生成类｜软件/SDK 自带文件；GB18030 编码；正文不足 200 字，结果仅供参考 | 2 | 0 |
| 程序生成类｜设备描述文件（程序生成） | 2 | 0 |
| 程序生成类｜软件/SDK 自带文件；正文不足 200 字，结果仅供参考 | 1 | 0 |
| 程序生成类｜程序自带说明/日志；GB18030 编码；正文不足 200 字，结果仅供参考 | 1 | 53 |
| 程序生成类｜无中文的代码/日志/数据类文本；GB18030 编码；正文不足 200 字，结果仅供参考 | 1 | 0 |
| 程序生成类｜设备描述文件（程序生成）；GB18030 编码 | 1 | 28 |
| **合计** | **2191** | **20.8** |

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

## 七、评分口径与方法说明（v2）

### 八维度与权重（S = Σ 权重×维度分，权重由校准集拟合）

| 维度 | 权重 | 校准集 AUC | 说明 |
|---|---:|---:|---|
| 模板化连接词 | 0.019 | 0.635 | 「首先/其次/综上所述/值得注意的是」等路标词的散文密度（同一词 500 字内重复加罚） |
| 套路化开头结尾 | 0.019 | 0.683 | 全文扫描套路开场与收尾（散文体 + 工程体双词库，收尾位置加权） |
| 句式重复程度 | 0.019 | 0.564 | 「不是A而是B」等二分对照壳模具配额 + 高阈值句首复读/相邻句雷同 |
| 句长规律性 | 0.33 | 0.883 | 散文句长变异系数 CV（过低 = 节奏均匀 = AI 向）；短长句交替为人写信号降分 |
| 抽象空泛表达 | 0.344 | 0.785 | 空泛表达五层词库密度：老黑话/工程AI腔/评义词/拔高八股/模糊归因/对话残留 |
| 结构化模板 | 0.019 | 0.74 | 加粗标签 bullet、箭头步骤链、同构小标题、破折号癖、引号强调、状态符、版本戳等 13 类模板信号 |
| 表达多样性 | 0.23 | 0.889 | MATTR 词汇多样性（高→AI）、引号/破折号/问句/段首路标词密度 |
| 虚化限定 | 0.019 | 0.502 | 模糊限定词（HEDGE）、冒号引导句、「通过X实现Y」模板、语气词缺失 |

### 等级判定

| 等级 | 分数区间 |
|---|---|
| 自然表达 | 0–20 |
| 轻微 AI 味 | 21–40 |
| 中度 AI 味 | 41–60 |
| 浓厚 AI 味 | 61–80 |
| 重度 AI 味 | 81–100 |

### 处理规则（v2 新增）

1. **预处理分流**：剥离 Markdown 代码块/表格/标题/引用行，语言类维度只对「散文集合」计分，结构类信号对原文计分——消除代码行假阳性与表格稀释。
2. **截断采样**：每篇取前 20000 字符参与评分；超长文档已在明细标注。
3. **docx**：仅提取 `word/document.xml` 正文文本（表格文字计入，页眉页脚不计）；不足 200 字标注「仅供参考」。
4. **编码**：txt/md 先按 UTF-8 严格解码，失败回退 GB18030，仍失败标记「无法读取」。
5. **语域识别**：按表格/编号/代码占比与术语特征判定 工程/公文/散文/对话/英文 五档；工程与公文启用豁免（序数信号、四字格、被动句降权），呼应「规范化文体是全行业误报重灾区」的调研结论。
6. **反向降权**：精确数据/日期/版本号密度、转折与不完美表述、第一人称、口语词、语气词出现 → 每项抵扣 3–5 分（封顶 16 分），保护含真实数据的工程文档。
7. **权重与量程**：8 维权重与分位数校准映射由校准集（30 篇 AI 直出 + 28 篇 2014–2022 人写工程文档 + 9 篇 ZCode 生成物）网格搜索拟合，验收指标：AI/人写分离度 ≥30（实测 44.3）、AI 中度以上 ≥80%（实测 80%）、人写 ≤40 占比 ≥90%（实测 93%）、AUC 0.936。
8. **解读提示**：41–55 分的工程/公文类文档多为文体特征所致，建议结合「典型命中」列人工复核；纯散文类文本 60 分以上才有较强的 AI 参与嫌疑。

---
*（由 AI 味检测器 v2 批量脚本生成 · 本地运行 · 不上传文本）*