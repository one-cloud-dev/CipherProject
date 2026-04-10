import { motion } from 'framer-motion'
import { BookOpen, Play, Eye, Layers } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Теория',
    description: 'Краткое объяснение истории и принципа работы каждого алгоритма',
  },
  {
    icon: Play,
    title: 'Интерактив',
    description: 'Введи свой текст и ключ — получи результат мгновенно',
  },
  {
    icon: Eye,
    title: 'Визуализация',
    description: 'Пошаговый разбор: как именно буква превращается в другую букву',
  },
  {
    icon: Layers,
    title: 'Разнообразие',
    description: 'Четыре алгоритма: от простого сдвига до перестановки по рельсам',
  },
]

export function FeatureSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <p className="font-mono-cipher text-xs tracking-[0.3em] uppercase mb-3" style={{ color: '#22c55e' }}>
            Возможности
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: '#e5ffe9' }}>
            Что умеет этот сайт
          </h2>
          <p style={{ color: '#9cc9a8' }}>
            Каждый шифр — отдельная страница с полной демонстрацией
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="p-6 rounded-xl"
                style={{
                  background: '#101915',
                  border: '1px solid rgba(74,222,128,0.1)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: 'rgba(74,222,128,0.1)' }}
                >
                  <Icon size={20} style={{ color: '#4ade80' }} />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: '#e5ffe9' }}>
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#9cc9a8' }}>
                  {f.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
