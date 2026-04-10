import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Copy, Check } from 'lucide-react'

interface CipherResultProps {
  result: string
  mode: 'encrypt' | 'decrypt'
}

export function CipherResult({ result, mode }: CipherResultProps) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(result).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  if (!result) return null

  return (
    <AnimatePresence>
      <motion.div
        key={result}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-xl mb-6"
        style={{
          background: '#0f1713',
          border: '1px solid rgba(74,222,128,0.2)',
          boxShadow: '0 0 20px rgba(74,222,128,0.05)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-3 border-b"
          style={{ borderColor: 'rgba(74,222,128,0.1)' }}
        >
          <span className="font-mono-cipher text-xs tracking-widest" style={{ color: '#22c55e' }}>
            {mode === 'encrypt' ? '▶ РЕЗУЛЬТАТ ШИФРОВАНИЯ' : '▶ РЕЗУЛЬТАТ РАСШИФРОВКИ'}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 font-mono-cipher text-xs px-3 py-1.5 rounded-lg transition-all"
            style={{
              color: copied ? '#4ade80' : '#9cc9a8',
              background: copied ? 'rgba(74,222,128,0.1)' : 'rgba(74,222,128,0.04)',
              border: '1px solid rgba(74,222,128,0.15)',
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Скопировано' : 'Копировать'}
          </button>
        </div>

        {/* Result text */}
        <div className="px-5 py-5">
          <p
            className="font-mono-cipher text-xl md:text-2xl font-semibold tracking-wider break-all leading-relaxed"
            style={{
              color: '#4ade80',
              textShadow: '0 0 20px rgba(74,222,128,0.25)',
            }}
          >
            {result}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
