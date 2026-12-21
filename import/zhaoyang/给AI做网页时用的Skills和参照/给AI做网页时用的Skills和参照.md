---
title: 给 AI 做网页时用的 Skills 和参照
description: 整理 2026 年 12 月几则设计资源帖：Google 前端 Skill、十个设计 Skills、十个参照站，以及 GLSL Studies。按任务选用，避免一次装上一整份清单。
author: 朝阳
date: 2026-12-21
tags:
  - Skills
  - 网页设计
  - 前端
  - 设计资源
category: tools
cover: /assets/ai-design-skills-and-refs/cover.jpg
coverTone: dark
---

# 给 AI 做网页时用的 Skills 和参照

模型写代码已经够快，页面仍容易做成同一副样子：默认字体、平均分配的卡片、说不清来源的渐变。先给它参照、技能和可执行的设计约束，第一版会稳很多。

2026 年 12 月前后，几则帖子分别给了四类材料。瑟提推荐把 Google 的前端设计 Skill 装进 Agent。高山仰止列了十个设计向 Skills。Hedy.eth 列了十个能抬高设计参照的网站。阿零推荐了一个 GLSL 着色器仓库，方便把具体视觉效果交给编程 Agent 去接进页面。

这些清单适合按任务选用。下面按「先定方向，再补工艺，最后才上重效果」来排。Star 数取 2026 年 12 月 21 日 GitHub 公开数据，只说明传播热度。

## 先装一份能管住第一版的 Skill

瑟提（[@SeTi553191](https://x.com/SeTi553191)）在 12 月 14 日推荐给 Antigravity 安装 Google 的前端 Skill，见[原帖](https://x.com/SeTi553191/status/2132302056169832481)。文件在 [google-gemini/demolab 的 gemini-frontend-design](https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md)。仓库说明写的是：这里存放用来搭建和复现 Gemini 演示的 Skills、提示词和脚本。这份 Skill 的用途是按 brief 设计和实现打磨过的网站与 Web 应用，覆盖布局、颜色、字体、图像和动效。

帖子把它概括成四点：先定视觉方向和版式层次；把控配色对比和字体层级；把过渡和微交互做进组件；生成后再回头检查全页。对照 Skill 原文，这四点都能对上，原文还更具体。

**先承诺一个视觉方向。** 用户点名了某种风格，就顺着做。没点名时，从题目本身的材料、环境和受众去取颜色和节奏，少走类别套话。模型常自动滑向米色配陶土色，或深灰底加紫色霓虹。除非 brief 就是这样，否则应换更宽的色谱。全站最多两套字体。正文区域最多三档字号，小标题、按钮、标签靠字重、字体和颜色区分。正文行宽不超过大约 65 个字符。

**首屏跟页面用途走。** 新闻、博客、后台、文档、目录、工具页、简历，应直接进入内容，不要先挡一块全屏营销横幅。品牌页、产品页、作品集如果需要首屏，就让标题和主视觉占住宽度，避免左右对半的模板构图。首屏说明文字保持很短，主操作通常只留一个。首屏下面也要保持同一套完成度，不要第一屏很满，往下变成普通三列卡片。

**图像和动效要有理由。** 密集工作区里，装饰照片会跟控件抢位置。交互过渡宜短，大约 140–240ms，并尊重系统的「减弱动态效果」设置。工具页、信息流、侧栏导航保持普通滚动即可。

**交付前按清单看真页面。** Skill 明确禁止标题上方的装饰性眉题、不能点的徽章、首屏底下的指标条、按钮墙、卡片套卡片、装饰性编号、假的 LIVE 标记。文案直接说产品做什么。有浏览器工具时，要看桌面首屏、桌面下滑后的区块，以及 390×844 的手机画面，再集中改一轮。

安装方式按原帖即可：把 Skill 链接交给 Antigravity 或你常用的 Agent，让它按 `SKILL.md` 装好。这份 Skill 适合当默认前端约束。它管方向、字体纪律和常见 AI 套版，不负责替你选定某一个品牌的具体长相。具体长相仍要靠 `DESIGN.md` 或你指定的参照。

## 十个设计 Skills，按任务选用

高山仰止（[@GaoShanZkk](https://x.com/GaoShanZkk)）在 12 月 2 日列了十个设计 Skills，见[原帖](https://x.com/GaoShanZkk/status/2128040860269076676)。他的判断是：与其反复改提示词，不如给 AI 装上设计师的知识库和工作流。原帖按当时的 Star 数排列。下表补上 12 月 21 日的公开 Star，方便对照热度变化。

| Skill | 原帖中的用途 | 仓库 | 12 月 21 日 Star |
| --- | --- | --- | ---: |
| Hallmark | 减少千篇一律的布局和视觉，处理 AI 味重的页面 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 71,712 |
| UI/UX Pro Max | 覆盖多种技术栈、配色、字体和交互的设计技能库 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 166,112 |
| Taste Skill | 艺术指导、视觉构图和细节处理 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 131,741 |
| Scroll World | 把普通落地页做成可滚动的 3D 体验 | [oso95/scroll-world](https://github.com/oso95/scroll-world) | 11,954 |
| Jakub's Skills | 打磨字体、间距、阴影和微交互 | [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | 14,354 |
| Frontend Slides | 做排版完整、风格明确的 HTML 演示文稿 | [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | 34,832 |
| Diagram Design | 54 种图表类型，输出 HTML 和 SVG | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 83,255 |
| Archify | 把想法、业务逻辑和代码结构收成交互图 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | 112,774 |
| AI Website Cloner | 根据网站 URL 复现布局、样式和交互 | [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | 41,356 |
| Google Stitch Skills | 配合 Stitch MCP 做界面、生成页面、提取设计系统 | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | 18,582 |

这十个仓库并不在同一层。可以按任务拆开：

- **先去掉套版。** Hallmark、Taste Skill、UI/UX Pro Max、Google 的 `gemini-frontend-design` 都在管「第一眼不要像默认 AI 页」。同类总技能留一个即可，避免两套互相打架的审美规则同时生效。
- **再补细节。** Jakub's Skills 更适合第一版已经能看之后，回头收字体、间距、阴影和微交互。
- **专项另装。** 要做滚动叙事落地页，再用 Scroll World。要做 HTML 幻灯，用 Frontend Slides。要画出版式图表，用 Diagram Design。要解释架构或业务流程，用 Archify。
- **有明确参照站时。** AI Website Cloner 适合学习别人的布局和交互结构。复现之后仍要换成自己的内容、品牌和约束，并核对授权与使用边界。
- **已经在用 Stitch 时。** Stitch Skills 跟 Stitch MCP 配套，用来做界面、生成页面、提取设计系统。没有这条工具链，不必为了清单去装。

原帖说这些仓库累计超过 64 万 Star。到 12 月 21 日，上表十个仓库的 Star 合计约 68.7 万，单项也都比发帖时更高。热度说明传播范围。是否适合你的项目，还要自己跑一页看看。

Google 那份 `gemini-frontend-design` 不在这十个名单里。它更短，也更像一份交付纪律。可以把它当作默认前端 Skill，再按任务加一个专项 Skill。

## 十个参照站，按用途打开

Hedy.eth（[@Crypto_hedyEth](https://x.com/Crypto_hedyEth)）在 12 月 14 日列了十个网站，见[原帖](https://x.com/Crypto_hedyEth/status/2132343851109306877)。帖子的背景是：现在一个提示词就能让 AI 去做 3D 网站、大幅度动效和细节很多的界面。参照站的作用，是先让人看见完成度，再把看见的东西写成约束。

按用途可以分成四组。

**看完整网页的完成度。**

- [Awwwards](https://www.awwwards.com)：获奖与提名网站。适合看首屏如何建立主题、滚动如何推进叙事、字体颜色图像如何形成识别。它帮你建立评价标准，较少直接给出可复制模块。
- [Godly](https://godly.website)：偏创意和实验性的网页合集。常规方案显得平时，可以来这里换方向。带回去之后，仍要检查可读性、性能和手机上的表现。

**看动效和可复制组件。**

- [60fps.design](https://60fps.design)：界面动效参考。看的时候记下时机、反馈的是什么状态、关掉动画后信息是否还清楚。
- [21st.dev](https://21st.dev)：可复制的界面组件。
- [Aceternity UI](https://ui.aceternity.com)：视觉效果比较强的动态组件。
- [Magic UI](https://magicui.design)：偏落地页的动态组件。

组件站缩短的是「看到效果」和「验证实现」之间的距离。复制之前，按项目品牌、性能和减弱动态效果的偏好改一版。

**看提示词、3D 和生成工具。**

- [Scrolltide](https://scrolltide.co)：滚动驱动的模板和提示词，可交给 Claude、Cursor 一类工具去做交互页。原帖写的是 600 多个提示词并附代码。2026 年 12 月 21 日打开站点，首页写的是 206 个模板，并按落地页、3D 网站、首屏、组件、背景、页脚、后台等分类。以站点当前目录为准。
- [Three.js](https://threejs.org)：在网页里做 3D 的基础库。
- [Shadertoy](https://shadertoy.com)：着色器效果和交互图形。适合找非常规视觉，再决定要不要放进产品页。
- [Lovable](https://lovable.dev)：把想法收成可运行的应用或网站。它是生成入口，参照和约束仍要你自己准备。

一条比较省事的看法是：先用 Awwwards、Godly 定完成度，再用 60fps 和组件站找具体交互，最后才决定要不要上 3D 或着色器。展示向的效果用在品牌页和活动页更合适；后台和工具页优先保证阅读和操作。

## 需要具体画面时，再去翻着色器

阿零（[@awe0_io](https://x.com/awe0_io)）在 12 月 10 日推荐了 [gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies)，见[原帖](https://x.com/awe0_io/status/2131002841770950960)。发帖时仓库大约有 547 种 GLSL 效果，覆盖冰川、云雾、水面、毛发、织物和光线折射，每一种都有源码和预览。用法是：看到合适的效果，把源码交给 Codex 或 Claude Code，整合进自己的网站。

到 12 月 21 日，仓库说明已经写成 1,000 个动画研究：44 个合集里的 653 个程序化图形研究，加上 347 个 Shader Skills 展示。技术栈是 GLSL ES 3.00 和 WebGL2。合集从机械零件、材质、毛发、地形、液体、冰雪，一直到光学、织物、城市铺装和游戏特效。仓库提供离线画廊，也可以按目录和编号导出完整片元着色器。许可证是 MIT。当天公开 Star 为 2,247。

这个仓库给的是画面本身的算法。适合这些情况：品牌页需要一块有材质感的背景；产品与某种物理现象有关，比如冰、织物、金属、烟雾；你已经有明确预览，只差把效果接进页面。

接入时有几件实事要先说清：

1. 先在仓库预览里选定具体编号，再导出源码，避免只对模型说「做个高级背景」。
2. 告诉 Agent 这是 WebGL2 片元着色器，需要画布、分辨率和时间均匀变量，并处理窗口尺寸变化。
3. 给性能和降级留后路：手机上可改成静态预览图；系统开启减弱动态效果时停止动画。
4. 效果服从阅读。正文和按钮上面不要铺一层看不清字的动态背景。

Shadertoy 适合发散，GLSL Studies 适合带着预览和源码去实现。两者可以前后使用。

## 一条能落地的顺序

下次让 AI 做网页，可以按这个顺序：

1. **定用途。** 工具页、后台、文档，直接进入内容。品牌页和活动页，再考虑强首屏和重动效。
2. **定约束。** 安装一份总设计 Skill，例如 `gemini-frontend-design`，或 Hallmark、Taste Skill、UI/UX Pro Max 里的一个。项目若已有 `DESIGN.md`，写明先读它。
3. **找参照。** 用 Awwwards 或 Godly 看完成度，用 60fps 和组件站看交互。把看中的两点写成具体要求，比如首屏结构、按钮反馈、卡片层级。
4. **按任务加专项。** 幻灯、图表、架构图、滚动 3D、克隆参照站，各自用对应 Skill。
5. **真要独特画面时。** 从 GLSL Studies 或 Shadertoy 选定一个效果，连同源码和降级方案一起交给 Agent。
6. **看真页面。** 桌面和手机各看一遍。清单上的 Skill 再多，也替代不了这一步。

Skills 和参照站解决的是材料和纪律。页面最终好不好用，还是要回到具体任务：这一屏要人做成什么，哪些装饰可以删掉。

## 来源

- 瑟提，[给 Antigravity 装上 Google 前端 Skill](https://x.com/SeTi553191/status/2132302056169832481)，2026-12-14
- 高山仰止，[十个设计 Skills](https://x.com/GaoShanZkk/status/2128040860269076676)，2026-12-02
- Hedy.eth，[十个设计参照站](https://x.com/Crypto_hedyEth/status/2132343851109306877)，2026-12-14
- 阿零，[GLSL Studies 仓库推荐](https://x.com/awe0_io/status/2131002841770950960)，2026-12-10
- Skill 原文：[gemini-frontend-design/SKILL.md](https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md)
- 着色器仓库：[gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies)
