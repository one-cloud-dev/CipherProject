import { motion } from 'framer-motion'
import { ChevronDown, Terminal, Zap } from 'lucide-react'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export function HeroSection() {
  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="mb-8"
      >
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono-cipher text-xs tracking-widest"
          style={{
            background: 'rgba(34,197,94,0.08)',
            border: '1px solid rgba(74,222,128,0.25)',
            color: '#22c55e',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-green-primary animate-pulse"
            style={{ boxShadow: '0 0 6px rgba(34,197,94,0.8)' }}
          />
          <Terminal size={11} />
          СИСТЕМА АКТИВНА · ШИФРЫ ГОТОВЫ
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
        {/* Eyebrow */}
        <motion.p
          variants={item}
          className="font-mono-cipher text-sm tracking-[0.3em] uppercase mb-4"
          style={{ color: '#4ade80' }}
        >
          Криптография · Демонстрация
        </motion.p>

        {/* Title */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          style={{ color: '#e5ffe9' }}
        >
          Мир{' '}
          <span
            className="inline-block"
            style={{
              color: '#4ade80',
              textShadow: '0 0 30px rgba(74,222,128,0.4)',
            }}
          >
            Шифров
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
          style={{ color: '#9cc9a8' }}
        >
          Смотри, как обычный текст превращается в зашифрованное сообщение.
          <br />
          Четыре классических алгоритма с пошаговой визуализацией.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('ciphers')}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Zap size={16} />
            Выбрать шифр
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="btn-outline inline-flex items-center gap-2"
          >
            Как это работает?
          </button>
        </motion.div>
      </motion.div>

      {/* Quick encode sample */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-16 font-mono-cipher text-sm flex items-center gap-4"
        style={{ color: '#4a7a58' }}
      >
        <span style={{ color: '#9cc9a8' }}>HELLO</span>
        <span className="tracking-widest">——→</span>
        <span style={{ color: '#4ade80', textShadow: '0 0 10px rgba(74,222,128,0.4)' }}>
          KHOOR
        </span>
        <span className="text-xs">/ Цезарь, сдвиг +3</span>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
        style={{ color: '#4a7a58' }}
      >
        <span className="font-mono-cipher text-xs tracking-widest">ПРОКРУТИ</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  )
}
