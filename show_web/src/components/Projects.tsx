import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { type Project, defaultProjects } from '../data/projects'
import { useTheme } from '../context/ThemeContext'

// localStorage 键名
const STORAGE_KEY = 'portfolio_projects'

// 从 localStorage 加载项目数据
function loadProjects(): Project[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch {
      return defaultProjects
    }
  }
  return defaultProjects
}

// 保存项目数据到 localStorage
function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

// 生成唯一 ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 编辑表单状态
interface FormData {
  title: string
  description: string
  techStack: string
  github: string
}

// 空表单
const emptyForm: FormData = {
  title: '',
  description: '',
  techStack: '',
  github: '',
}

function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const { theme } = useTheme()
  const isLightTheme = theme === 'light'

  // 初始化加载
  useEffect(() => {
    setProjects(loadProjects())
  }, [])

  // 打开新增模态框
  const handleAdd = () => {
    setEditingId(null)
    setFormData(emptyForm)
    setIsModalOpen(true)
  }

  // 打开编辑模态框
  const handleEdit = (project: Project) => {
    setEditingId(project.id)
    setFormData({
      title: project.title,
      description: project.description,
      techStack: project.techStack.join(', '),
      github: project.github || '',
    })
    setIsModalOpen(true)
  }

  // 删除项目
  const handleDelete = (id: string) => {
    const updated = projects.filter((p) => p.id !== id)
    setProjects(updated)
    saveProjects(updated)
  }

  // 保存项目（新增或编辑）
  const handleSave = () => {
    if (!formData.title.trim()) return

    const techStackArray = formData.techStack
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t)

    if (editingId) {
      // 编辑模式
      const updated = projects.map((p) =>
        p.id === editingId
          ? {
              ...p,
              title: formData.title.trim(),
              description: formData.description.trim(),
              techStack: techStackArray,
              github: formData.github.trim() || undefined,
            }
          : p
      )
      setProjects(updated)
      saveProjects(updated)
    } else {
      // 新增模式
      const newProject: Project = {
        id: generateId(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        techStack: techStackArray,
        github: formData.github.trim() || undefined,
      }
      const updated = [...projects, newProject]
      setProjects(updated)
      saveProjects(updated)
    }

    setIsModalOpen(false)
  }

  return (
    <section id="projects" className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        {/* 标题 */}
        <motion.h2
          className={`text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent transition-all duration-700 ${
            isLightTheme
              ? 'bg-gradient-to-r from-gray-700 to-gray-900'
              : 'bg-gradient-to-r from-indigo-500 to-purple-500'
          }`}
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          项目作品
        </motion.h2>

        {/* 卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative rounded-xl border transition-colors"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-color)',
              }}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* 卡片内容 */}
              <div className="p-6 flex flex-col gap-3">
                <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>

                {/* 技术栈标签 */}
                <div className="flex flex-wrap gap-2 mt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-tertiary)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 链接 */}
                <div className="flex gap-3 mt-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm transition-colors"
                      style={{ color: 'var(--text-tertiary)' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-tertiary)'}
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(project)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    color: 'var(--text-tertiary)',
                  }}
                  aria-label="编辑"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors hover:bg-red-500/50"
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    color: 'var(--text-tertiary)',
                  }}
                  aria-label="删除"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}

          {/* 新增按钮卡片 */}
          <motion.button
            onClick={handleAdd}
            className="rounded-xl border-2 border-dashed min-h-[200px] flex items-center justify-center transition-colors"
            style={{ borderColor: 'var(--border-color)' }}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: projects.length * 0.1 }}
          >
            <span className="text-4xl transition-colors" style={{ color: 'var(--text-tertiary)' }}>+</span>
          </motion.button>
        </div>
      </div>

      {/* 编辑模态框 */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-sm"
            style={{ backgroundColor: theme === 'light' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.5)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className="border rounded-xl p-6 w-full max-w-md"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-color)',
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
                {editingId ? '编辑项目' : '新增项目'}
              </h3>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>项目名称</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:border-indigo-500"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    placeholder="输入项目名称"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>项目描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:border-indigo-500 resize-none"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    rows={3}
                    placeholder="输入项目描述"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>技术栈（逗号分隔）</label>
                  <input
                    type="text"
                    value={formData.techStack}
                    onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:border-indigo-500"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    placeholder="React, TypeScript, Node.js"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>GitHub 链接</label>
                  <input
                    type="text"
                    value={formData.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:border-indigo-500"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 rounded-lg border transition-colors"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  取消
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:opacity-90 transition-opacity"
                >
                  保存
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
