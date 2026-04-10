import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Circle } from 'lucide-react'
import type { CipherInfo } from '@/data/ciphers'

const difficultyColors: Record<string, string> = {
  easy: '#22c55e',
  medium: '#eab308',
  hard: '#ef4444',
}

const difficultyBg: Record<string, string> = {
  easy: 'rgba(34,197,94,0.1)',
  medium: 'rgba(234,179,8,0.1)',
  hard: 'rgba(239,68,68,0.1)',
}

interface CipherCardProps {
  cipher: CipherInfo
  index: number
}

export function CipherCard({ cipher, index }: CipherCardProps) {
  const color = difficultyColors[cipher.difficulty]
  const bg = difficultyBg[cipher.difficulty]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col h-full"
    >
      <Link
        to={cipher.route}
        className="flex flex-col h-full p-6 rounded-xl"
        style={{
          background: '#0f1713',
          border: '1px solid rgba(74,222,128,0.12)',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.borderColor = 'rgba(74,222,128,0.35)'
          el.style.boxShadow = '0 0 30px rgba(74,222,128,0.08), 0 8px 32px rgba(0,0,0,0.4)'
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.borderColor = 'rgba(74,222,128,0.12)'
          el.style.boxShadow = 'none'
        }}
      >
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="font-mono-cipher text-xs tracking-widest mb-1" style={{ color: '#4a7a58' }}>
              {cipher.nameEn.toUpperCase()}
            </p>
            <h3 className="text-lg font-semibold" style={{ color: '#e5ffe9' }}>
              {cipher.name}
            </h3>
          </div>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-cipher text-xs font-medium shrink-0"
            style={{ background: bg, color, border: `1px solid ${color}30` }}
          >
            <Circle size={5} fill={color} stroke="none" />
            {cipher.difficultyLabel}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: '#9cc9a8' }}>
          {cipher.shortDescription}
        </p>

        {/* Example */}
        <div
          className="rounded-lg px-4 py-3 mb-5 font-mono-cipher"
          style={{ background: 'rgba(6,17,11,0.8)', border: '1px solid rgba(74,222,128,0.08)' }}
        >
          <div className="flex items-center gap-3 text-sm">
            <span style={{ color: '#9cc9a8' }}>{cipher.example.input}</span>
            <span style={{ color: '#4a7a58' }}>→</span>
            <span
              style={{ color: '#4ade80', textShadow: '0 0 8px rgba(74,222,128,0.3)' }}
            >
              {cipher.example.output}
            </span>
          </div>
          <p className="text-xs mt-1.5" style={{ color: '#4a7a58' }}>
            {cipher.example.label}
          </p>
        </div>

        {/* Era */}
        <p className="font-mono-cipher text-xs mb-4" style={{ color: '#4a7a58' }}>
          {cipher.era}
        </p>

        {/* CTA */}
        <div
          className="flex items-center gap-2 text-sm font-medium font-mono-cipher mt-auto"
          style={{
            color: '#22c55e',
            transition: 'gap 0.2s',
          }}
        >
          <span>Открыть демонстрацию</span>
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </div>
      </Link>
    </motion.div>
  )
}
