import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'

interface TheoryCardProps {
  title: string
  paragraphs: string[]
  keyFact?: string
}

export function TheoryCard({ title, paragraphs, keyFact }: TheoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-xl p-6 mb-8"
      style={{ background: '#101915', border: '1px solid rgba(74,222,128,0.1)' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <BookOpen size={16} style={{ color: '#4ade80' }} />
        <h2 className="font-semibold" style={{ color: '#e5ffe9' }}>
          {title}
        </h2>
      </div>
      <div className="space-y-2">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed" style={{ color: '#9cc9a8' }}>
            {p}
          </p>
        ))}
      </div>
      {keyFact && (
        <div
          className="mt-4 px-4 py-3 rounded-lg font-mono-cipher text-xs"
          style={{
            background: 'rgba(74,222,128,0.06)',
            border: '1px solid rgba(74,222,128,0.15)',
            color: '#4ade80',
          }}
        >
          {keyFact}
        </div>
      )}
    </motion.div>
  )
}
