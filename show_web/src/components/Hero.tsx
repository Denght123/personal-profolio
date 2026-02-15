import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

function Hero() {
  const { theme } = useTheme()
  const isLightTheme = theme === 'light'

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-3xl w-full flex flex-col items-center text-center gap-8">
        {/* 大标题 - 渐变色 */}
        <motion.h1
          className={`text-5xl md:text-7xl font-bold bg-clip-text text-transparent transition-all duration-700 ${
            isLightTheme
              ? 'bg-gradient-to-r from-gray-700 to-gray-900'
              : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'
          }`}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          你好，我是 Traveler
        </motion.h1>

        {/* 简介 */}
        <motion.p
          className="text-lg md:text-xl leading-relaxed max-w-xl"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          励志一名热爱技术的全栈开发者，专注于构建优雅且高性能的 Web 应用。
        </motion.p>

      </div>
    </section>
  )
}

export default Hero
