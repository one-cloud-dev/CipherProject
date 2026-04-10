import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageShell } from '@/components/layout/PageShell'

export function NotFoundPage() {
  return (
    <PageShell>
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p
            className="font-mono-cipher text-8xl font-bold mb-4"
            style={{ color: '#4ade80', textShadow: '0 0 30px rgba(74,222,128,0.3)' }}
          >
            404
          </p>
          <p className="text-xl mb-8" style={{ color: '#9cc9a8' }}>
            Страница не найдена
          </p>
          <Link to="/" className="btn-primary inline-block">
            На главную
          </Link>
        </motion.div>
      </div>
    </PageShell>
  )
}
