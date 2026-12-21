---
title: 网页少了这 16 个动效仓库
description: Dario 列出 16 个前端动效仓库。页面显得像 AI 套版，常常是滚动、转场、物理和 3D 都没接上。按任务选用，不要一次全装。
author: 朝阳
date: 2026-12-21
tags:
  - 前端
  - 动效
  - 网页设计
  - 开源库
category: tools
cover: /assets/web-motion-libraries/cover.jpg
coverTone: dark
---

# 网页少了这 16 个动效仓库

AI 写出来的页面，常见问题不只是配色和卡片。滚动是浏览器默认速度，区块一次性铺开，按钮没有回弹，换页整页闪白。静态页能看，用起来仍像模板。

Dario（[@dariosolenne](https://x.com/dariosolenne)）在 2026 年 12 月 20 日发了一则西班牙语帖：[Tu web parece hecha con IA porque le faltan estos 16 repos](https://x.com/dariosolenne/status/2134651532012409264)。意思是：网页看着像 AI 做的，是因为少了这 16 个仓库。他把清单交给模型，希望页面更接近设计工作室的完成度。帖子覆盖六类能力：运动、滚动、艺术、物理、轮播、3D。最后给了一条顺序：草图 → 滚动 → 动画 → 细节 → 发布。

这 16 个仓库解决的是实现层。它们替代不了布局、字体和文案。下面按用途拆开，并补上 2026 年 12 月 21 日的 GitHub 公开 Star，方便对照热度。一次全装，页面会又重又乱。

## 先按任务选，再交给模型

同类能力留一个主力即可。滚动平滑用 Lenis，滚动入场用 AOS 或 GSAP 的 ScrollTrigger，不必两套入场动画叠在同一段内容上。React 项目里的组件动效用 Motion；跨框架、时间轴和滚动叙事更常落到 GSAP。3D 用 Three.js；已经是 React 技术栈，再用 React Three Fiber 把场景写成组件。

| 仓库 | 帖中的用途 | 更适合什么时候用 | 12 月 21 日 Star |
| --- | --- | --- | ---: |
| [Barba.js](https://github.com/barbajs/barba) | 换页像应用一样顺 | 多页站点要做页面转场 | 13,024 |
| [Theatre.js](https://github.com/theatre-js/theatre) | 用时间轴驱动整场动画 | 需要可视化编排镜头和关键帧 | 13,367 |
| [Paper.js](https://github.com/paperjs/paper.js) | 用代码变形矢量图形 | 路径、布尔运算、可编辑矢量插画 | 15,267 |
| [Typed.js](https://github.com/mattboldt/typed.js) | 标题自己打出来 | 首屏一句轮换口号 | 16,298 |
| [Lenis](https://github.com/darkroomengineering/lenis) | 滚动更顺 | 长页、作品集、滚动叙事 | 17,926 |
| [Matter.js](https://github.com/liabru/matter-js) | 网页里的重力和碰撞 | 可拖、可撞的 2D 物理互动 | 18,797 |
| [p5.js](https://github.com/processing/p5.js) | 少量代码做生成艺术 | 草图、粒子、教学向视觉实验 | 24,567 |
| [AOS](https://github.com/michalsnik/aos) | 滚动时区块出现 | 普通落地页的轻量入场 | 28,047 |
| [GSAP](https://github.com/greensock/GSAP) | 专业级动画 | 时间轴、滚动绑定、复杂编排 | 32,644 |
| [Lottie](https://github.com/airbnb/lottie-web) | 把 After Effects 动画收成小文件 | 设计师已有 AE 动效，要放到网页 | 33,241 |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | 把 3D 场景写成 React 组件 | React 项目里的 Three.js 场景 | 34,533 |
| [Motion](https://github.com/motiondivision/motion) | 卡片和按钮带弹簧 | React / JS 里的界面微交互 | 37,059 |
| [Swiper](https://github.com/nolimits4web/swiper) | 触控滑块和 3D 轮播 | 图集、卡片滑动、移动端轮播 | 41,929 |
| [PixiJS](https://github.com/pixijs/pixijs) | 很快的 WebGL 2D 图形 | 大量精灵、粒子、互动 2D 画面 | 49,209 |
| [Anime.js](https://github.com/juliangarnier/anime) | 一套 API 驱动多种动画 | 轻量 DOM / SVG / Canvas 动画 | 76,227 |
| [Three.js](https://github.com/mrdoob/three.js) | 浏览器里的 3D 世界 | 产品展示、场景、WebGL 体验 | 121,839 |

仓库自己的说明和帖子大体一致。Barba.js 做页面之间的流畅转场。Theatre.js 是网页上的运动设计编辑器。Paper.js 在 Canvas 上做矢量图形脚本。Lenis 的口号是把平滑滚动做对。GSAP 现在写明完全免费，插件也包含在内。Lottie 负责在网页和移动端播放 After Effects 导出的动画。PixiJS 当前说明覆盖 WebGPU 和 WebGL。Three.js 仍是浏览器 3D 的基础库。

有几处维护节奏值得先看一眼。Barba.js、Theatre.js、AOS 最近一次代码推送分别停在 2024 年 12 月、2024 年 8 月、2024 年 3 月。它们仍被广泛使用，新项目接入前最好看一眼 issue 和当前文档。Lenis、GSAP、Motion、Swiper、PixiJS、Anime.js、Three.js、p5.js、Paper.js 在 2026 年仍有更新。

## 六类能力分别补什么

**滚动。** Lenis 改的是滚动本身的手感。AOS 改的是区块进入视口时怎么出现。长页作品集通常先定 Lenis，再决定要不要入场。工具页和后台优先保持原生滚动，阅读和操作比顺滑更重要。

**页面转场。** Barba.js 适合多页站点，让离开和进入有连续感。单页应用如果已经有自己的路由动画，不必再叠一层。

**界面微交互。** Motion 适合按钮、卡片、抽屉这类弹簧反馈。Anime.js 更轻，适合 DOM 和 SVG 的短动画。Typed.js 只解决标题打字，用在首屏一句轮换文案即可，正文不要跟着打字。

**时间轴和复杂编排。** GSAP 适合把多段动画排进同一条时间轴，或跟滚动进度绑定。Theatre.js 适合需要在编辑器里拖关键帧、再导出到页面的场景，尤其和 Three.js 一起用时。

**图形、物理和生成艺术。** p5.js 适合快速画出生成图形。Paper.js 适合矢量路径和变形。PixiJS 适合大量 2D 对象同时动。Matter.js 负责重力和碰撞，画面还要另接渲染。Lottie 适合已经在 After Effects 里做好的图标和插画动画。

**3D 和轮播。** Three.js 是底层。React 项目用 React Three Fiber 组织场景。Swiper 解决的是触控滑动和图集，和 3D 场景不是同一件事。帖子里写的「3D 轮播」是 Swiper 的一种效果，真要做可旋转的三维物体，还是回到 Three.js。

## 按页面类型收成三套组合

普通产品落地页，不必上 3D。比较稳的组合是：Lenis 或保持原生滚动，加上 Motion 或 GSAP 做入场和按钮反馈，需要图集时再加 Swiper。设计师已经交付 AE 动画，再加 Lottie。

作品集或品牌叙事页，可以走帖子里的顺序：先定草图和版式，再定滚动，再排动画，最后补细节。滚动用 Lenis，编排用 GSAP 或 Theatre.js，需要生成图形时再加 p5.js 或 Paper.js。

要做可逛的 3D 场景，再上 Three.js。React 项目用 React Three Fiber。物理互动如果只是 2D 掉落和碰撞，Matter.js 就够。PixiJS 留给高性能 2D，不要和 Three.js 抢同一块画布，除非页面本来就分成两层。

后台、文档、表单页，优先保证可读和可点。这类页面加上 Typed.js、全页视差和物理掉落，完成度不会因此变高。

## 交给 AI 时把仓库写成约束

只说「做炫一点」，模型容易同时引入好几套动画库。更清楚的写法是点名任务和库：

```text
这是一个品牌落地页，技术栈为原生 HTML + CSS + JS。
滚动使用 Lenis，区块入场使用 GSAP ScrollTrigger。
按钮和卡片反馈保持克制，时长大约 140–240ms。
不要引入 Three.js、Matter.js、Typed.js。
系统开启「减弱动态效果」时，关闭平滑滚动和入场动画。
写完后在桌面和 390px 宽度各检查一遍：文字是否仍可读，滚动是否还能用键盘和触控板操作。
```

React 项目把 Motion 或 React Three Fiber 写进约束即可。已经有 `DESIGN.md` 时，先读设计规范，再决定动效预算。动效库解决的是运动怎么实现；页面先要有清楚的层级和内容。

帖子最后那条顺序仍然有用：先有草图，再处理滚动，再排动画，再补细节，最后发布。库是中间几步的材料。第一步仍是这一页要人看懂什么、做成什么。

## 来源

- Dario，[Tu web parece hecha con IA porque le faltan estos 16 repos](https://x.com/dariosolenne/status/2134651532012409264)，2026-12-20
- 各仓库 GitHub 页面与公开 Star，采集于 2026-12-21
