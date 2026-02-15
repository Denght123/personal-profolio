// 项目数据结构
export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  github?: string
}

// 默认示例数据
export const defaultProjects: Project[] = [
  {
    id: '1',
    title: '个人博客系统',
    description: '基于 Next.js 和 MDX 构建的个人博客，支持 Markdown 写作、代码高亮和暗色模式。',
    techStack: ['Next.js', 'TypeScript', 'MDX', 'Tailwind CSS'],
    github: 'https://github.com',
  },
  {
    id: '2',
    title: '任务管理工具',
    description: '一款轻量级看板应用，支持拖拽排序、多项目管理和实时协作。',
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    github: 'https://github.com',
  },
  {
    id: '3',
    title: 'AI 图片生成器',
    description: '接入 Stable Diffusion API 的图片生成工具，提供提示词模板和历史记录功能。',
    techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    github: 'https://github.com',
  },
]
