import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { SITE_NAME } from '@/lib/constants'

export function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="border-b"
        style={{
          background: 'rgba(6,17,11,0.85)',
          backdropFilter: 'blur(12px)',
          borderColor: 'rgba(74,222,128,0.1)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 15 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <Lock
                size={18}
                className="text-green-bright"
                style={{ filter: 'drop-shadow(0 0 6px rgba(74,222,128,0.5))' }}
              />
            </motion.div>
            <span
              className="font-mono-cipher font-semibold tracking-wider text-sm"
              style={{ color: '#4ade80' }}
            >
              {SITE_NAME}
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-6">
            {!isHome && (
              <Link
                to="/"
                className="font-mono-cipher text-xs tracking-wider transition-colors"
                style={{ color: '#9cc9a8' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#4ade80')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#9cc9a8')}
              >
                ← Все шифры
              </Link>
            )}
            <div
              className="font-mono-cipher text-xs tracking-widest px-2 py-1 rounded"
              style={{
                color: '#22c55e',
                border: '1px solid rgba(34,197,94,0.2)',
                background: 'rgba(34,197,94,0.05)',
              }}
            >
              v1.0
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
