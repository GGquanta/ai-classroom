---
title: Kubai Icons：一套会动的开源图标
description: 认识 Kubai Icons 的分层、双色和线性三种风格，学会在官网挑选、下载或接入页面，并附上交给 AI 批量使用和补画图标的提示词。
author: niuqq
date: 2026-12-14
tags:
  - kubai-icons
  - icons
  - agent-skills
category: tools
cover: /assets/kubai-icons-guide/cover.png
coverTone: light
---

<script setup>
import KubaiIconBoard from '../../.vitepress/theme/components/KubaiIconBoard.vue'
</script>

[Kubai Icons](https://icons.kubai.design/zh/) 是一套可商用的开源 SVG 图标库，也提供给编程助手使用的 Skill。它适合想让界面更有反馈感、又不想手动画图标的人。

三种风格合计有 **5300 多个**图标，覆盖文件、界面、通信、人物、设备、图表等常见场景。官网支持中文搜索、改色、复制代码、下载 SVG/PNG，以及把多枚图标打成 ZIP。

每个图标都有静止和悬停两种姿态：文件夹打开、信封拆开、锁解开。动画约半秒；系统开启「减弱动态效果」时，图标会保持静止。

<KubaiIconBoard />

## 先选一种风格

同一个物体通常有三种画法。拿不准时，按钮和菜单直接选线性；只有需要明显视觉重点时再选分层。

| 风格 | 什么时候用 | React 引入路径 |
| --- | --- | --- |
| 分层 | 封面、空状态、大尺寸重点图标 | `kubai-icons-react` |
| 双色 | 导航、列表、标签，想要比线性更醒目时 | `kubai-icons-react/duotone` |
| 线性 | 按钮、菜单、表单，和文字并排时 | `kubai-icons-react/line` |

以「文件夹」为例，三种风格大致是这样：

![同一种图标的三种风格：分层、双色、线性](images/style-compare.png)

线性图标的默认线宽是 `2`：细字可用 `1.5`，粗字可用 `2.5`。不传颜色时，图标会跟随文字颜色；分层风格觉得太跳时，可设为 `soft`。

需要「新建、完成、关闭」时，优先搜索组合名称，例如 `folder-plus`、`user-check`、`bell-off`，不用重新画一个图标。

## 三步开始使用

### 1. 到官网挑图标

打开[图标站](https://icons.kubai.design/zh/icons/)，直接搜索中文词，例如「文件夹」「天气」「导出」。只需要几张图时，选择颜色后下载 SVG 或 PNG；需要在项目里复用时，进入下一步。

### 2. 安装对应的包

| 项目 | 安装包 |
| --- | --- |
| React、Next.js | `npm i kubai-icons-react` |
| Vue、Nuxt | `npm i kubai-icons-vue` |
| Svelte | `npm i kubai-icons-svelte` |
| Solid | `npm i kubai-icons-solid` |
| 只下载和管理 SVG | `npm i kubai-icons-static` |

### 3. 放进页面

图标按需导入：页面只用了哪些，构建产物就只会包含哪些。下面以 React 的线性图标为例；给按钮加 `data-kubai-trigger`，图标加 `trigger="parent"`，鼠标移动到按钮任何位置都会播放动画。

```tsx
import { Search } from "kubai-icons-react/line";

<button data-kubai-trigger>
  <Search size={16} strokeWidth={2} trigger="parent" />
  搜索
</button>
```

Vue 项目安装 `kubai-icons-vue`，从 `kubai-icons-vue/line` 导入；属性写法改为 `:stroke-width="2"`。没有构建步骤的普通网页，可使用官网脚本和 `<kubai-icon name="folder">`，具体见[文档](https://icons.kubai.design/zh/docs/)。

## 需要时再看

如果图标名来自配置或接口，例如 `"pin"`，用动态组件按名字加载，仍然不会把整库打进页面：

```tsx
import { DynamicIcon } from "kubai-icons-react/line/dynamic";

<DynamicIcon name="pin" size={16} strokeWidth={2} trigger="parent" />
```

## 交给 AI 批量使用

需要把整页按钮和导航换成这套图标时，把下面内容发给 Cursor 或其他编程助手：

```text
给这个项目的按钮和顶部导航加上合适的 Kubai Icons。
按钮、菜单用线性风格，线宽 2。
鼠标放到按钮上时再播放动作：按钮加 data-kubai-trigger，图标加 trigger="parent"。
去 https://icons.kubai.design/zh/icons/?style=line 按含义挑选。
没有合适的列出来，别硬凑。
```

库里没有合适的图标时，再让助手用 Skill 补画。先安装 Skill（Cursor 的技能目录是 `~/.cursor/skills/`）：

```text
请帮我安装 Kubai Icons Skill：
将 https://github.com/kubai087/kubai-icons 克隆到技能目录，文件夹名叫 kubai-icons。
已经有了就更新到最新。确认里面有 SKILL.md，好了告诉我。
```

```text
用 Kubai Icons 的线性 Skill，按项目里现有图标的风格，给「导出」画一个图标。
按「导出」的含义设计图标和悬停动作。
线宽 2。先对照现成图标来画，检查通过后再放进项目。
```

更多说明：[文档](https://icons.kubai.design/zh/docs/)、[图标库](https://icons.kubai.design/zh/icons/)、[Skill](https://icons.kubai.design/zh/skill/)。图标数量与三种风格以 [GitHub 仓库](https://github.com/kubai087/kubai-icons) 为准。
