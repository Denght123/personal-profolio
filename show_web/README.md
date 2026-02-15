# Traveler - 个人作品集网站

一个简洁优雅的个人作品集网站，支持深色/浅色主题切换，采用现代前端技术栈构建。

## 预览

- **浅色主题**：白底黑字，深灰渐变标题，极简风格
- **深色主题**：黑底白字，蓝紫渐变标题，现代感强

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| [React](https://react.dev/) | 19.x | UI 框架 |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | 类型安全 |
| [Vite](https://vitejs.dev/) | 7.x | 构建工具 |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | 样式框架 |
| [Framer Motion](https://www.framer.com/motion/) | 11.x | 动画库 |

## 功能特性

### 已完成功能

| 功能 | 描述 |
|------|------|
| **Hero 区域** | 大标题 + 个人简介，渐变色标题动画入场 |
| **Header 导航** | 固定导航栏，锚点平滑滚动，移动端汉堡菜单 |
| **Projects 展示** | 项目卡片网格布局，支持新增/编辑/删除 |
| **数据持久化** | 项目数据存储在 localStorage，刷新不丢失 |
| **主题切换** | 深色/浅色主题一键切换，0.7s 平滑过渡 |
| **响应式设计** | 移动端/平板/桌面端自适应 |
| **SEO 优化** | 完整 meta 标签、Open Graph、robots.txt、sitemap |

### 交互细节

- 导航链接悬停渐变下划线动画
- 项目卡片悬停显示编辑/删除按钮
- 模态框点击背景关闭
- 技术栈标签药丸样式

## 项目结构

```
show_web/
├── public/
│   ├── favicon.svg          # 网站图标
│   ├── robots.txt            # 爬虫规则
│   └── sitemap.xml           # 站点地图
├── src/
│   ├── components/
│   │   ├── Header.tsx        # 导航栏组件
│   │   ├── Hero.tsx          # 首页区域组件
│   │   └── Projects.tsx      # 项目展示组件
│   ├── context/
│   │   └── ThemeContext.tsx  # 主题上下文
│   ├── data/
│   │   └── projects.ts       # 项目数据结构
│   ├── App.tsx               # 根组件
│   ├── main.tsx              # 入口文件
│   └── index.css             # 全局样式
├── index.html                # HTML 模板
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 快速开始

### 环境要求

- Node.js 18.x 或更高版本
- npm 9.x 或更高版本

### 安装依赖

```bash
cd show_web
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173 查看效果。

### 生产构建

```bash
npm run build
```

构建产物位于 `dist/` 目录。

### 预览构建

```bash
npm run preview
```

## 自定义配置

### 修改个人信息

编辑 `src/components/Hero.tsx`：

```tsx
<motion.h1>
  你好，我是 Your Name  // 修改姓名
</motion.h1>

<motion.p>
  你的个人简介...       // 修改简介
</motion.p>
```

### 修改导航链接

编辑 `src/components/Header.tsx`：

```tsx
const navLinks = [
  { label: '首页', href: '#hero', isExternal: false },
  { label: '项目', href: '#projects', isExternal: false },
  { label: '作者', href: 'https://github.com/your-username', isExternal: true },
]
```

### 修改默认项目数据

编辑 `src/data/projects.ts`：

```tsx
export const defaultProjects: Project[] = [
  {
    id: '1',
    title: '项目名称',
    description: '项目描述',
    techStack: ['React', 'TypeScript'],
    github: 'https://github.com/...',
  },
]
```

### 修改 SEO 信息

编辑 `index.html`：

- 修改 `<title>` 和 meta description
- 将 `https://your-domain.com` 替换为实际域名
- 添加 `/og-image.png` 社交分享图片（1200×630px）

## 主题配置

主题 CSS 变量定义在 `src/index.css`：

```css
/* 浅色主题 */
:root,
[data-theme="light"] {
  --bg-primary: #ffffff;
  --text-primary: #000000;
  /* ... */
}

/* 深色主题 */
[data-theme="dark"] {
  --bg-primary: #0a0a0a;
  --text-primary: #ffffff;
  /* ... */
}
```

## 部署

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

1. 连接 GitHub 仓库
2. 构建命令：`npm run build`
3. 发布目录：`dist`

### 静态托管

将 `dist/` 目录内容上传至任意静态文件服务器。

## 待开发功能

- [ ] About 关于我组件
- [ ] Contact 联系方式组件
- [ ] Footer 页脚组件
- [ ] 技能标签管理

## 许可证

MIT License
