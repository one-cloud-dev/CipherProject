import { useEffect, useRef, useState } from 'react'
import { randomChar, randomInt } from '@/lib/utils'

interface ScrambleLineProps {
  text: string
  opacity: number
  delay: number
  speed?: number
}

type CharState = { char: string; scrambled: boolean }

export function ScrambleLine({ text, opacity, delay, speed = 80 }: ScrambleLineProps) {
  const [chars, setChars] = useState<CharState[]>(() =>
    text.split('').map((c) => ({ char: c, scrambled: false }))
  )
  const [phase, setPhase] = useState<'idle' | 'scrambling' | 'unscrambling'>('idle')
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    let cancelled = false

    async function runCycle() {
      // initial delay
      await new Promise((r) => setTimeout(r, delay))
      if (cancelled) return

      while (!cancelled) {
        // Scramble phase: progressively replace chars
        setPhase('scrambling')
        const len = text.length
        const order = Array.from({ length: len }, (_, i) => i).sort(() => Math.random() - 0.5)

        for (const idx of order) {
          if (cancelled) return
          await new Promise((r) => {
            frameRef.current = setTimeout(r, randomInt(speed * 0.5, speed * 1.5))
          })
          setChars((prev) => {
            const next = [...prev]
            next[idx] = { char: randomChar(), scrambled: true }
            return next
          })
        }

        // Hold scrambled
        await new Promise((r) => setTimeout(r, randomInt(800, 1600)))
        if (cancelled) return

        // Noise phase: rapidly cycle random chars
        for (let t = 0; t < randomInt(4, 8); t++) {
          if (cancelled) return
          await new Promise((r) => setTimeout(r, 120))
          setChars((prev) =>
            prev.map((c) => (c.scrambled ? { char: randomChar(), scrambled: true } : c))
          )
        }

        // Unscramble phase: restore original
        setPhase('unscrambling')
        const restoreOrder = [...order].sort(() => Math.random() - 0.5)
        for (const idx of restoreOrder) {
          if (cancelled) return
          await new Promise((r) => {
            frameRef.current = setTimeout(r, randomInt(speed * 0.3, speed * 1.2))
          })
          setChars((prev) => {
            const next = [...prev]
            next[idx] = { char: text[idx], scrambled: false }
            return next
          })
        }

        setPhase('idle')
        // Pause before next cycle
        await new Promise((r) => setTimeout(r, randomInt(2000, 5000)))
      }
    }

    runCycle()

    return () => {
      cancelled = true
      if (frameRef.current) clearTimeout(frameRef.current)
    }
  }, [text, delay, speed])

  return (
    <span
      className="font-mono-cipher tracking-wider whitespace-pre select-none"
      style={{ opacity }}
    >
      {chars.map((c, i) => (
        <span
          key={i}
          style={{
            color: c.scrambled ? '#4ade80' : '#9cc9a8',
            textShadow: c.scrambled ? '0 0 8px rgba(74,222,128,0.6)' : 'none',
            transition: 'color 0.05s, text-shadow 0.05s',
          }}
        >
          {c.char}
        </span>
      ))}
    </span>
  )
}
