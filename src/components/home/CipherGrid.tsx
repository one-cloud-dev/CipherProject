import { motion } from 'framer-motion'
import { CIPHERS } from '@/data/ciphers'
import { CipherCard } from './CipherCard'

export function CipherGrid() {
  return (
    <section id="ciphers" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14 text-center"
        >
          <p
            className="font-mono-cipher text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: '#22c55e' }}
          >
            Алгоритмы
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#e5ffe9' }}>
            Выбери шифр
          </h2>
          <p className="max-w-lg mx-auto" style={{ color: '#9cc9a8' }}>
            Четыре классических алгоритма с интерактивной демонстрацией и пошаговым объяснением
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CIPHERS.map((cipher, i) => (
            <CipherCard key={cipher.id} cipher={cipher} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
