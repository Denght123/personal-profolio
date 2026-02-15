# 个人作品集网站 - 开发进度

## 项目概述

基于 React + TypeScript + Tailwind CSS 开发的个人作品集网站，采用深色主题设计。

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19 | UI 框架 |
| TypeScript | 5.x | 类型安全 |
| Vite | 7.x | 构建工具 |
| Tailwind CSS | 4.x | 样式框架 |
| Framer Motion | 11.x | 动画库 |

## 项目结构

```
show_web/
├── src/
│   ├── components/
│   │   ├── Hero.tsx       # 首页英雄区（头像、标题、简介）
│   │   └── Projects.tsx   # 项目展示区
│   ├── data/
│   │   └── projects.ts    # 项目数据（类型定义 + 示例数据）
│   ├── App.tsx            # 根组件
│   ├── main.tsx           # 入口文件
│   └── index.css          # 全局样式（Tailwind + 深色主题）
├── AGENTS.md              # 开发规范
├── TECH_DESIGN.md         # 技术设计
├── 个人作品集网站 PRD.md   # 产品需求文档
└── package.json
```

## 已完成功能

### 1. 项目初始化
- [x] React + TypeScript + Vite 脚手架
- [x] Tailwind CSS v4 配置（通过 @tailwindcss/vite 插件）
- [x] Framer Motion 安装
- [x] 深色主题基础样式（背景 #0a0a0a，文字 #ffffff）

### 2. Hero 组件
- [x] 圆形头像（占位图 + 弹性入场动画）
- [x] 渐变色大标题（indigo → purple → pink）
- [x] 简介文字
- [x] CTA 按钮（查看作品、联系我）
- [x] 响应式布局 + 入场动画

### 3. Projects 组件
- [x] 项目数据结构定义（Project 接口）
- [x] 示例项目数据（3 个）
- [x] 项目卡片：截图、标题、描述、技术栈标签
- [x] 项目链接（在线预览、GitHub）
- [x] 响应式网格布局（1/2/3 列）
- [x] 滚动入场动画

## 待开发功能

按 PRD.md 和 TECH_DESIGN.md 要求：

- [ ] Header 组件（导航栏）
- [ ] About 组件（关于我 + 技能列表）
- [ ] Contact 组件（联系方式）
- [ ] Footer 组件
- [ ] skills.ts 数据文件

## 设计规范

- **深色主题**：背景 `#0a0a0a`，文字 `#ffffff`
- **渐变强调色**：`indigo-500 → purple-500 → pink-500`
- **动画**：使用 Framer Motion 实现平滑入场动画
- **响应式**：移动端优先，适配平板和桌面

## 运行命令

```bash
cd g:/claude_code_pj/show_web
npm run dev      # 开发服务器
npm run build    # 生产构建
```
