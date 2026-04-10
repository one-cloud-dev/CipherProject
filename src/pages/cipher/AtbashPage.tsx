import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CIPHERS } from '@/data/ciphers'
import { CipherLayout } from '@/components/cipher/CipherLayout'
import { TheoryCard } from '@/components/cipher/TheoryCard'
import { CipherControls, type CipherMode } from '@/components/cipher/CipherControls'
import { CipherResult } from '@/components/cipher/CipherResult'
import { atbashEncrypt } from '@/algorithms/atbash'

const cipher = CIPHERS.find((c) => c.id === 'atbash')!

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

interface CharStep {
  original: string
  mirrored: string
  posFrom: number
  posTo: number
  isLetter: boolean
}

function buildSteps(text: string): CharStep[] {
  return text.split('').map((char) => {
    const isLetter = /[a-zA-Z]/.test(char)
    if (!isLetter) return { original: char, mirrored: char, posFrom: -1, posTo: -1, isLetter: false }
    const upper = char.toUpperCase()
    const idx = ALPHA.indexOf(upper)
    const mirrorIdx = 25 - idx
    const mirrored = char === upper ? ALPHA[mirrorIdx] : ALPHA[mirrorIdx].toLowerCase()
    return { original: char, mirrored, posFrom: idx, posTo: mirrorIdx, isLetter: true }
  })
}

export function AtbashPage() {
  const [text, setText] = useState('HELLO')
  const [mode, setMode] = useState<CipherMode>('encrypt')
  const [result, setResult] = useState('')
  const [steps, setSteps] = useState<CharStep[]>([])
  const [hasRun, setHasRun] = useState(false)

  function handleRun() {
    const out = atbashEncrypt(text)
    setResult(out)
    setSteps(buildSteps(text))
    setHasRun(true)
  }

  return (
    <CipherLayout cipher={cipher}>
      <TheoryCard
        title="Как работает Атбаш"
        paragraphs={[
          'Атбаш — один из древнейших шифров подстановки, упомянутый в Библии (книга Иеремии). Алфавит «переворачивается»: первая буква заменяется последней, вторая — предпоследней и так далее.',
          'Атбаш является симметричным: зашифрованное сообщение расшифровывается той же операцией. Шифрование и дешифрование — одно и то же.',
        ]}
        keyFact="A↔Z · B↔Y · C↔X · D↔W · ... · Формула: зашифр(x) = 25 − x (в индексах 0–25)"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                <div className="rounded-lg px-3 py-3 overflow-x-auto" style={{ background: 'rgba(6,17,11,0.8)', border: '1px solid rgba(74,222,128,0.08)' }}>
                  <p className="font-mono-cipher text-xs mb-2" style={{ color: '#4a7a58' }}>
                    ТАБЛИЦА ЗАМЕНЫ
                  </p>
                  <div className="flex gap-0 font-mono-cipher text-xs whitespace-nowrap">
                    {ALPHA.split('').map((ch, i) => (
                      <div key={i} className="flex flex-col items-center w-5">
                        <span style={{ color: '#9cc9a8' }}>{ch}</span>
                        <span style={{ color: '#4a7a58', fontSize: '8px' }}>↕</span>
                        <span style={{ color: '#4ade80' }}>{ALPHA[25 - i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            }
          />
          <CipherResult result={result} mode={mode} />
        </div>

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
                    ПОШАГОВЫЙ РАЗБОР · зеркало алфавита
                  </span>
                </div>

                <div className="p-4 max-h-96 overflow-y-auto">
                  <div className="grid grid-cols-4 gap-1 mb-3 px-2">
                    {['БУКВА', 'ПОЗИЦИЯ', 'ЗЕРКАЛО', 'РЕЗУЛЬТАТ'].map((h) => (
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
                        className="grid grid-cols-4 gap-1 px-2 py-1.5 rounded-lg"
                        style={{ background: step.isLetter ? 'rgba(74,222,128,0.04)' : 'transparent' }}
                      >
                        <span className="font-mono-cipher text-sm font-semibold" style={{ color: step.isLetter ? '#e5ffe9' : '#4a7a58' }}>
                          {step.original === ' ' ? '␣' : step.original}
                        </span>
                        <span className="font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>
                          {step.isLetter ? `[${step.posFrom}]` : '—'}
                        </span>
                        <span className="font-mono-cipher text-xs" style={{ color: '#9cc9a8' }}>
                          {step.isLetter ? `25−${step.posFrom}=${step.posTo}` : '—'}
                        </span>
                        <span
                          className="font-mono-cipher text-sm font-semibold"
                          style={{
                            color: step.isLetter ? '#4ade80' : '#4a7a58',
                            textShadow: step.isLetter ? '0 0 8px rgba(74,222,128,0.3)' : 'none',
                          }}
                        >
                          {step.mirrored === ' ' ? '␣' : step.mirrored}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!hasRun && (
            <div className="rounded-xl p-8 text-center" style={{ background: '#0f1713', border: '1px dashed rgba(74,222,128,0.1)' }}>
              <p className="font-mono-cipher text-sm" style={{ color: '#4a7a58' }}>
                Нажми кнопку, чтобы увидеть пошаговый разбор
              </p>
            </div>
          )}
        </div>
      </div>
    </CipherLayout>
  )
}
