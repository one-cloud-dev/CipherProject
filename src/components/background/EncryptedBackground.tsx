import { useMemo } from 'react'
import { ScrambleLine } from './ScrambleLine'
import { BACKGROUND_WORDS } from '@/lib/constants'
import { randomInt } from '@/lib/utils'

interface LineConfig {
  text: string
  top: number
  left: number
  opacity: number
  delay: number
  fontSize: number
}

function generateLines(): LineConfig[] {
  const lines: LineConfig[] = []

  // Spread lines across the full screen in a grid-like pattern
  const rows = 14
  for (let i = 0; i < rows; i++) {
    const wordsPerRow = randomInt(2, 4)
    for (let j = 0; j < wordsPerRow; j++) {
      const word = BACKGROUND_WORDS[Math.floor(Math.random() * BACKGROUND_WORDS.length)]
      lines.push({
        text: word,
        top: (i / rows) * 100 + randomInt(-2, 2),
        left: (j / wordsPerRow) * 90 + randomInt(0, 8),
        opacity: Math.random() * 0.12 + 0.04, // 0.04 – 0.16
        delay: randomInt(0, 8000),
        fontSize: randomInt(10, 13),
      })
    }
  }

  return lines
}

export function EncryptedBackground() {
  const lines = useMemo(() => generateLines(), [])

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(74,222,128,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(74,222,128,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Slow scan line */}
      <div
        className="absolute left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(74,222,128,0.15), transparent)',
          animation: 'scan 12s linear infinite',
          top: 0,
        }}
      />

      {/* Scramble text lines */}
      {lines.map((line, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: `${line.top}%`,
            left: `${line.left}%`,
            fontSize: `${line.fontSize}px`,
          }}
        >
          <ScrambleLine
            text={line.text}
            opacity={line.opacity}
            delay={line.delay}
          />
        </div>
      ))}

      {/* Radial vignette to keep center readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 40%, transparent 30%, rgba(6,17,11,0.85) 100%)',
        }}
      />
    </div>
  )
}
