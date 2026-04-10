import { Construction } from 'lucide-react'

export function ComingSoon() {
  return (
    <div
      className="rounded-2xl p-16 text-center"
      style={{ background: '#0f1713', border: '1px solid rgba(74,222,128,0.12)' }}
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
        style={{ background: 'rgba(74,222,128,0.08)' }}
      >
        <Construction size={28} style={{ color: '#4ade80' }} />
      </div>
      <h2 className="text-xl font-semibold mb-3" style={{ color: '#e5ffe9' }}>
        Демонстрация скоро появится
      </h2>
      <p className="font-mono-cipher text-sm max-w-sm mx-auto" style={{ color: '#9cc9a8' }}>
        Интерактивная демонстрация этого шифра находится в разработке.
        <br />
        Алгоритм и визуализация будут добавлены на следующем этапе.
      </p>

      <div
        className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono-cipher text-xs"
        style={{
          background: 'rgba(74,222,128,0.06)',
          border: '1px solid rgba(74,222,128,0.15)',
          color: '#22c55e',
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: '#22c55e' }}
        />
        В РАЗРАБОТКЕ
      </div>
    </div>
  )
}
