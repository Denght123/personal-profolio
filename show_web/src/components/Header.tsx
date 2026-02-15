import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

function Header() {
  // 滚动时添加背景效果
  const [isScrolled, setIsScrolled] = useState(false)
  // 移动端菜单开关
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // 主题切换
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 平滑滚动到锚点
  const scrollToAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  // 导航链接配置
  const navLinks = [
    { label: '首页', href: '#hero', isExternal: false },
    { label: '项目', href: '#projects', isExternal: false },
    { label: '作者', href: 'https://github.com/Denght123', isExternal: true },
  ]

  // 浅色主题判断
  const isLightTheme = theme === 'light'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isLightTheme
          ? isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5'
            : 'bg-transparent'
          : isScrolled
            ? 'bg-[#0a0a0a]/90 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'bg-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* 左侧：主题切换按钮 */}
        <button
          onClick={toggleTheme}
          className={`p-2 rounded-lg transition-colors duration-500 ${
            isLightTheme
              ? 'text-black/50 hover:text-black'
              : 'text-white/60 hover:text-white'
          }`}
          aria-label={isLightTheme ? '切换到深色模式' : '切换到浅色模式'}
        >
          {isLightTheme ? (
            // 浅色页面显示太阳图标（点击切换到深色）
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            // 深色页面显示月亮图标（点击切换到浅色）
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* 右侧：桌面端导航 */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.isExternal ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative text-sm transition-colors duration-300 group ${
                  isLightTheme
                    ? 'text-black/50 hover:text-black'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToAnchor(e, link.href)}
                className={`relative text-sm transition-colors duration-300 group ${
                  isLightTheme
                    ? 'text-black/50 hover:text-black'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </a>
            )
          ))}
        </nav>

        {/* 移动端汉堡按钮 */}
        <button
          className={`md:hidden p-2 transition-colors duration-500 ${
            isLightTheme
              ? 'text-black/50 hover:text-black'
              : 'text-white/60 hover:text-white'
          }`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="菜单"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* 移动端菜单 */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            className="md:hidden backdrop-blur-xl transition-colors duration-500"
            style={{
              backgroundColor: isLightTheme ? 'rgba(255, 255, 255, 0.95)' : 'rgba(10, 10, 10, 0.95)'
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-6 py-6 flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                link.isExternal ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-base transition-colors duration-300 ${
                      isLightTheme
                        ? 'text-black/50 hover:text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`text-base transition-colors duration-300 ${
                      isLightTheme
                        ? 'text-black/50 hover:text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                    onClick={(e) => scrollToAnchor(e, link.href)}
                  >
                    {link.label}
                  </a>
                )
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
