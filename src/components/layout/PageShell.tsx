import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'

interface PageShellProps {
  children: ReactNode
  withBackground?: boolean
}

export function PageShell({ children, withBackground = false }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#06110b' }}>
      <Header />
      <motion.main
        className="flex-1 pt-14"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  )
}
