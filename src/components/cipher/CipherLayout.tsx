import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Clock, Layers } from 'lucide-react'
import { PageShell } from '@/components/layout/PageShell'
import type { CipherInfo } from '@/data/ciphers'

interface CipherLayoutProps {
  cipher: CipherInfo
  children: ReactNode
}

const difficultyColors: Record<string, string> = {
  easy: '#22c55e',
  medium: '#eab308',
  hard: '#ef4444',
}

export function CipherLayout({ cipher, children }: CipherLayoutProps) {
  const color = difficultyColors[cipher.difficulty]

  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-cipher text-sm mb-10 transition-colors"
            style={{ color: '#4a7a58' }}
            onMouseEnter={(e) => ((e.target as HTMLElement).closest('a')!.style.color = '#4ade80')}
            onMouseLeave={(e) => ((e.target as HTMLElement).closest('a')!.style.color = '#4a7a58')}
          >
            <ArrowLeft size={14} />
            Все шифры
          </Link>
        </motion.div>

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mb-12"
        >
          <div className="flex flex-wrap items-start gap-4 mb-4">
            <div>
              <p
                className="font-mono-cipher text-xs tracking-widest uppercase mb-2"
                style={{ color: '#4a7a58' }}
              >
                {cipher.nameEn}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold" style={{ color: '#e5ffe9' }}>
                {cipher.name}
              </h1>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono-cipher text-xs mt-2"
              style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
            >
              {cipher.difficultyLabel}
            </div>
          </div>

          <p className="text-lg max-w-2xl mb-4" style={{ color: '#9cc9a8' }}>
            {cipher.description}
          </p>

          <div className="flex flex-wrap gap-4 font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>
            <div className="flex items-center gap-1.5">
              <Clock size={12} />
              {cipher.era}
            </div>
            <div className="flex items-center gap-1.5">
              <Layers size={12} />
              {cipher.tags.join(' · ')}
            </div>
          </div>
        </motion.div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {children}
        </motion.div>
      </div>
    </PageShell>
  )
}
