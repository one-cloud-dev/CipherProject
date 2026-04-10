import { motion } from 'framer-motion'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { useState } from 'react'

const examples = [
  { input: 'HELLO', output: 'KHOOR', label: 'Шифр Цезаря', sublabel: 'сдвиг +3', color: '#22c55e' },
  { input: 'HELLO', output: 'SVOOL', label: 'Атбаш', sublabel: 'зеркальный алфавит', color: '#4ade80' },
  { input: 'HELLO', output: 'RIJVS', label: 'Виженер', sublabel: 'ключ: KEY', color: '#86efac' },
  { input: 'HELLOWORLD', output: 'HOLELWRDLO', label: 'Rail Fence', sublabel: '3 рельса', color: '#22c55e' },
]

export function QuickExample() {
  const [active, setActive] = useState(0)
  const ex = examples[active]

  return (
    <section id="about" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: '#0f1713',
            border: '1px solid rgba(74,222,128,0.15)',
          }}
        >
          {/* Header */}
          <div
            className="px-8 py-5 border-b flex items-center gap-3"
            style={{ borderColor: 'rgba(74,222,128,0.1)', background: 'rgba(6,17,11,0.5)' }}
          >
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full" style={{ background: '#ef4444' }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#eab308' }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#22c55e' }} />
            </div>
            <span className="font-mono-cipher text-xs tracking-widest" style={{ color: '#4a7a58' }}>
              cipher_demo.sh
            </span>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            <p className="font-mono-cipher text-xs tracking-[0.25em] uppercase mb-8" style={{ color: '#22c55e' }}>
              $ encrypt --method {ex.label.toLowerCase().replace(/ /g, '_')}
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
              {/* Input */}
              <motion.div
                key={`in-${active}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-center"
              >
                <p className="font-mono-cipher text-xs mb-3 tracking-widest" style={{ color: '#4a7a58' }}>
                  ИСХОДНЫЙ ТЕКСТ
                </p>
                <div
                  className="font-mono-cipher text-4xl md:text-5xl font-bold tracking-[0.15em] px-8 py-4 rounded-xl"
                  style={{
                    color: '#e5ffe9',
                    background: 'rgba(6,17,11,0.6)',
                    border: '1px solid rgba(74,222,128,0.1)',
                  }}
                >
                  {ex.input}
                </div>
              </motion.div>

              {/* Arrow + label */}
              <div className="flex flex-col items-center gap-2">
                <ArrowRight
                  size={32}
                  style={{ color: ex.color, filter: `drop-shadow(0 0 8px ${ex.color}60)` }}
                  className="hidden md:block"
                />
                <ArrowRight
                  size={24}
                  style={{ color: ex.color, transform: 'rotate(90deg)' }}
                  className="md:hidden"
                />
                <div
                  className="font-mono-cipher text-xs px-3 py-1 rounded-full tracking-wider"
                  style={{
                    color: ex.color,
                    background: `${ex.color}15`,
                    border: `1px solid ${ex.color}30`,
                  }}
                >
                  {ex.label}
                </div>
                <p className="font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>
                  {ex.sublabel}
                </p>
              </div>

              {/* Output */}
              <motion.div
                key={`out-${active}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-center"
              >
                <p className="font-mono-cipher text-xs mb-3 tracking-widest" style={{ color: '#4a7a58' }}>
                  ЗАШИФРОВАН
                </p>
                <div
                  className="font-mono-cipher text-4xl md:text-5xl font-bold tracking-[0.15em] px-8 py-4 rounded-xl"
                  style={{
                    color: ex.color,
                    textShadow: `0 0 20px ${ex.color}50`,
                    background: 'rgba(6,17,11,0.6)',
                    border: `1px solid ${ex.color}25`,
                  }}
                >
                  {ex.output}
                </div>
              </motion.div>
            </div>

            {/* Switch buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {examples.map((e, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="font-mono-cipher text-xs px-4 py-2 rounded-lg transition-all"
                  style={{
                    background: active === i ? 'rgba(74,222,128,0.15)' : 'rgba(74,222,128,0.04)',
                    color: active === i ? '#4ade80' : '#9cc9a8',
                    border: `1px solid ${active === i ? 'rgba(74,222,128,0.4)' : 'rgba(74,222,128,0.1)'}`,
                  }}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
