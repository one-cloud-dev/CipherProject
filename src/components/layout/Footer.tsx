import { Lock } from 'lucide-react'
import { SITE_NAME } from '@/lib/constants'

export function Footer() {
  return (
    <footer
      className="border-t mt-20 py-10"
      style={{ borderColor: 'rgba(74,222,128,0.08)', background: 'rgba(6,17,11,0.6)' }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Lock size={14} style={{ color: '#4ade80' }} />
          <span className="font-mono-cipher text-xs tracking-wider" style={{ color: '#4a7a58' }}>
            {SITE_NAME}
          </span>
        </div>
        <p className="font-mono-cipher text-xs text-center" style={{ color: '#4a7a58' }}>
          Школьный проект · Демонстрация классических шифров
        </p>
        <p className="font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>
          caesar · atbash · vigenere · rail-fence
        </p>
      </div>
    </footer>
  )
}
