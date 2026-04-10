import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CIPHERS } from '@/data/ciphers'
import { CipherLayout } from '@/components/cipher/CipherLayout'
import { TheoryCard } from '@/components/cipher/TheoryCard'
import { CipherControls, type CipherMode } from '@/components/cipher/CipherControls'
import { CipherResult } from '@/components/cipher/CipherResult'
import { caesarEncrypt, caesarDecrypt } from '@/algorithms/caesar'

const cipher = CIPHERS.find((c) => c.id === 'caesar')!

interface CharStep {
  original: string
  shifted: string
  charIndex: number
  isLetter: boolean
}

function buildSteps(text: string, shift: number, mode: 'encrypt' | 'decrypt'): CharStep[] {
  const s = mode === 'encrypt' ? shift : -shift
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return text.split('').map((char, i) => {
    const upper = char.toUpperCase()
    const isLetter = /[a-zA-Z]/.test(char)
    if (!isLetter) return { original: char, shifted: char, charIndex: i, isLetter: false }
    const idx = ALPHA.indexOf(upper)
    const newIdx = ((idx + ((s % 26) + 26)) % 26)
    const shifted = char === upper ? ALPHA[newIdx] : ALPHA[newIdx].toLowerCase()
    return { original: char, shifted, charIndex: i, isLetter: true }
  })
}

export function CaesarPage() {
  const [text, setText] = useState('HELLO')
  const [shift, setShift] = useState(3)
  const [mode, setMode] = useState<CipherMode>('encrypt')
  const [result, setResult] = useState('')
  const [steps, setSteps] = useState<CharStep[]>([])
  const [hasRun, setHasRun] = useState(false)

  function handleRun() {
    const out = mode === 'encrypt' ? caesarEncrypt(text, shift) : caesarDecrypt(text, shift)
    setResult(out)
    setSteps(buildSteps(text, shift, mode))
    setHasRun(true)
  }

  const shiftLabel = mode === 'encrypt' ? `+${shift}` : `−${shift}`

  return (
    <CipherLayout cipher={cipher}>
      <TheoryCard
        title="Как работает шифр Цезаря"
        paragraphs={[
          'Каждая буква заменяется буквой, которая находится на N позиций правее в алфавите. Например, при сдвиге 3: A → D, B → E, Z → C (алфавит замкнут в кольцо).',
          'Назван в честь Юлия Цезаря, который использовал сдвиг +3 для переписки с военачальниками. Это один из первых известных примеров систематического шифрования.',
        ]}
        keyFact={`Формула: Зашифр(x) = (x + сдвиг) mod 26 · Расшифр(x) = (x − сдвиг + 26) mod 26`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: controls */}
        <div>
          <CipherControls
            text={text}
            onTextChange={setText}
            mode={mode}
            onModeChange={setMode}
            onRun={handleRun}
            placeholder="Например: HELLO"
            settings={
              <div>
                <label className="font-mono-cipher text-xs tracking-widest mb-3 block" style={{ color: '#4a7a58' }}>
                  СДВИГ: <span style={{ color: '#4ade80' }}>{shift}</span>
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={shift}
                    onChange={(e) => setShift(Number(e.target.value))}
                    className="flex-1 accent-green-500"
                    style={{ accentColor: '#22c55e' }}
                  />
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={shift}
                    onChange={(e) => setShift(Math.min(25, Math.max(1, Number(e.target.value))))}
                    className="w-16 text-center rounded-lg px-2 py-1.5 font-mono-cipher text-sm outline-none"
                    style={{
                      background: '#06110b',
                      border: '1px solid rgba(74,222,128,0.2)',
                      color: '#4ade80',
                    }}
                  />
                </div>
                {/* Alphabet preview */}
                <div className="mt-3 rounded-lg px-3 py-2 overflow-x-auto" style={{ background: 'rgba(6,17,11,0.8)', border: '1px solid rgba(74,222,128,0.08)' }}>
                  <div className="flex gap-0 font-mono-cipher text-xs whitespace-nowrap">
                    {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch, i) => {
                      const shifted = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[(i + shift) % 26]
                      return (
                        <div key={i} className="flex flex-col items-center w-5">
                          <span style={{ color: '#9cc9a8' }}>{ch}</span>
                          <span style={{ color: '#4a7a58', fontSize: '8px' }}>↓</span>
                          <span style={{ color: '#4ade80' }}>{shifted}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            }
          />

          <CipherResult result={result} mode={mode} />
        </div>

        {/* Right: steps */}
        <div>
          <AnimatePresence>
            {hasRun && steps.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl overflow-hidden"
                style={{ background: '#0f1713', border: '1px solid rgba(74,222,128,0.12)' }}
              >
                <div
                  className="px-5 py-3 border-b"
                  style={{ borderColor: 'rgba(74,222,128,0.1)', background: 'rgba(6,17,11,0.4)' }}
                >
                  <span className="font-mono-cipher text-xs tracking-widest" style={{ color: '#22c55e' }}>
                    ПОШАГОВЫЙ РАЗБОР · сдвиг {shiftLabel}
                  </span>
                </div>

                <div className="p-4 max-h-96 overflow-y-auto">
                  <div className="grid grid-cols-4 gap-1 mb-3 px-2">
                    {['БУКВА', 'ПОЗИЦИЯ', `СДВИГ ${shiftLabel}`, 'РЕЗУЛЬТАТ'].map((h) => (
                      <span key={h} className="font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-1">
                    {steps.map((step, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.025, duration: 0.2 }}
                        className="grid grid-cols-4 gap-1 px-2 py-1.5 rounded-lg items-center"
                        style={{
                          background: step.isLetter ? 'rgba(74,222,128,0.04)' : 'transparent',
                        }}
                      >
                        <span
                          className="font-mono-cipher text-sm font-semibold"
                          style={{ color: step.isLetter ? '#e5ffe9' : '#4a7a58' }}
                        >
                          {step.original === ' ' ? '␣' : step.original}
                        </span>
                        <span className="font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>
                          {step.isLetter
                            ? `[${step.original.toUpperCase().charCodeAt(0) - 65}]`
                            : '—'}
                        </span>
                        <span className="font-mono-cipher text-xs" style={{ color: '#9cc9a8' }}>
                          {step.isLetter ? `→ [${((step.original.toUpperCase().charCodeAt(0) - 65 + ((mode === 'encrypt' ? shift : -shift) % 26 + 26)) % 26)}]` : '—'}
                        </span>
                        <span
                          className="font-mono-cipher text-sm font-semibold"
                          style={{
                            color: step.isLetter ? '#4ade80' : '#4a7a58',
                            textShadow: step.isLetter ? '0 0 8px rgba(74,222,128,0.3)' : 'none',
                          }}
                        >
                          {step.shifted === ' ' ? '␣' : step.shifted}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!hasRun && (
            <div
              className="rounded-xl p-8 text-center"
              style={{ background: '#0f1713', border: '1px dashed rgba(74,222,128,0.1)' }}
            >
              <p className="font-mono-cipher text-sm" style={{ color: '#4a7a58' }}>
                Нажми «Зашифровать», чтобы увидеть пошаговый разбор
              </p>
            </div>
          )}
        </div>
      </div>
    </CipherLayout>
  )
}
