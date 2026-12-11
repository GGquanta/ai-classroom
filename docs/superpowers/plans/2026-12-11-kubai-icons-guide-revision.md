# Kubai Icons 指南改写 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将 Kubai Icons 文章改写为开发者和非开发者都能顺序阅读并完成首次使用的精简指南。

**Architecture:** 仅修改内容源 `content/library/tools/kubai-icons-guide.md`，不改动同步产物、主题组件或图标资产。文章按「认识 → 选风格 → 挑选与使用 → 补充场景 → 交给 AI」组织，以最小代码示例覆盖框架使用。

**Tech Stack:** Markdown、VitePress、现有 Vue 演示组件、npm。

## Global Constraints

- 内容源在 `content/library/`，不得直接编辑 `docs/articles/`。
- 保留现有 frontmatter、交互图标面板和外部资源链接。
- 不添加敏感信息，不修改主题组件或资产。
- 运行 `npm run docs:build` 验证渲染。

---

### Task 1: 重构并精简文章正文

**Files:**
- Modify: `content/library/tools/kubai-icons-guide.md`

**Interfaces:**
- Consumes: `KubaiIconBoard` Vue 组件和 Kubai Icons 的官网、文档、Skill、GitHub 链接。
- Produces: 面向混合读者的 Markdown 上手指南。

- [ ] **Step 1: 调整开场与风格选择**

将开场压缩为库的定位、可商用、静止与悬停状态；保留 `<KubaiIconBoard />`，并将三种风格的表格改为直接回答「何时选它」。

- [ ] **Step 2: 按上手顺序组织使用方式**

新增或调整为「先在官网用中文搜索并下载 SVG/PNG；项目中安装包；用线性图标完成按钮」的连续段落。保留 React 代码块和 Vue 的对应导入说明，避免罗列不影响首次使用的属性。

- [ ] **Step 3: 收拢进阶内容**

将运行时动态加载、普通网页使用和包选择表合并为「需要时再看」的小节；保留按需打包的说明，但不重复解释风格和颜色。

- [ ] **Step 4: 保留可执行的 AI 用法**

保留一段完整提示词，要求助手按语义选线性图标、仅在父级悬停时播放动画，并在缺少图标时列出而非硬凑；将安装 Skill 与自定义绘制压缩为可选延伸。

- [ ] **Step 5: 人工检查文章**

确认标题层级清晰、代码块语言标记正确、`<KubaiIconBoard />` 保持在 frontmatter 后、所有 Markdown 链接仍可读。

- [ ] **Step 6: Commit**

```bash
git add content/library/tools/kubai-icons-guide.md
git commit -m "docs: 优化 Kubai Icons 上手指南"
```

### Task 2: 验证站点构建

**Files:**
- Verify: `content/library/tools/kubai-icons-guide.md`

**Interfaces:**
- Consumes: 改写后的 Markdown 内容和现有站点构建脚本。
- Produces: 成功的 VitePress 生产构建。

- [ ] **Step 1: 构建站点**

```bash
npm run docs:build
```

Expected: 命令以退出码 0 完成，且不报告该文章的 Markdown、Vue 组件或链接解析错误。

- [ ] **Step 2: 复查构建结果**

确认构建输出中没有 `kubai-icons-guide.md`、`KubaiIconBoard.vue` 或 VitePress 渲染错误。

- [ ] **Step 3: Commit 验证前的最终状态**

```bash
git status --short content/library/tools/kubai-icons-guide.md
```

Expected: 若 Task 1 已提交，此路径无未提交修改。
