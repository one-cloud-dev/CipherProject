import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CIPHERS } from '@/data/ciphers'
import { CipherLayout } from '@/components/cipher/CipherLayout'
import { TheoryCard } from '@/components/cipher/TheoryCard'
import { CipherControls, type CipherMode } from '@/components/cipher/CipherControls'
import { CipherResult } from '@/components/cipher/CipherResult'
import { vigenereEncrypt, vigenereDecrypt } from '@/algorithms/vigenere'

const cipher = CIPHERS.find((c) => c.id === 'vigenere')!

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

interface CharStep {
  original: string
  keyChar: string
  keyShift: number
  resultPos: number
  result: string
  isLetter: boolean
  keyIdx: number
}

function buildSteps(text: string, key: string, mode: 'encrypt' | 'decrypt'): CharStep[] {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '') || 'A'
  let keyIdx = 0
  return text.split('').map((char) => {
    const isLetter = /[a-zA-Z]/.test(char)
    if (!isLetter) return { original: char, keyChar: '—', keyShift: 0, resultPos: -1, result: char, isLetter: false, keyIdx: -1 }

    const upper = char.toUpperCase()
    const charPos = ALPHA.indexOf(upper)
    const kChar = cleanKey[keyIdx % cleanKey.length]
    const kShift = ALPHA.indexOf(kChar)
    const shift = mode === 'encrypt' ? kShift : -kShift
    const resultPos = ((charPos + shift) % 26 + 26) % 26
    const result = char === upper ? ALPHA[resultPos] : ALPHA[resultPos].toLowerCase()
    const ki = keyIdx
    keyIdx++
    return { original: char, keyChar: kChar, keyShift: kShift, resultPos, result, isLetter: true, keyIdx: ki }
  })
}

const KEYWORD_COLORS = ['#4ade80', '#86efac', '#22c55e', '#16a34a', '#bbf7d0', '#a3e635', '#34d399']

export function VigenerePage() {
  const [text, setText] = useState('HELLO')
  const [key, setKey] = useState('KEY')
  const [mode, setMode] = useState<CipherMode>('encrypt')
  const [result, setResult] = useState('')
  const [steps, setSteps] = useState<CharStep[]>([])
  const [hasRun, setHasRun] = useState(false)

  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '') || 'A'

  function handleRun() {
    const out = mode === 'encrypt' ? vigenereEncrypt(text, key) : vigenereDecrypt(text, key)
    setResult(out)
    setSteps(buildSteps(text, key, mode))
    setHasRun(true)
  }

  return (
    <CipherLayout cipher={cipher}>
      <TheoryCard
        title="Как работает шифр Виженера"
        paragraphs={[
          'Каждая буква текста шифруется с помощью отдельного сдвига, который определяется соответствующей буквой ключевого слова. Ключ повторяется циклически на всю длину текста.',
          'Например, с ключом KEY: первая буква шифруется сдвигом K(10), вторая — E(4), третья — Y(24), четвёртая снова K(10) и так далее.',
        ]}
        keyFact="Зашифр(x, k) = (x + k) mod 26 · Расшифр(x, k) = (x − k + 26) mod 26, где k — позиция буквы ключа"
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
                <label className="font-mono-cipher text-xs tracking-widest mb-2 block" style={{ color: '#4a7a58' }}>
                  КЛЮЧЕВОЕ СЛОВО
                </label>
                <input
                  type="text"
                  value={key}
                  onChange={(e) => setKey(e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 20))}
                  placeholder="KEY"
                  className="w-full rounded-lg px-4 py-2.5 font-mono-cipher text-sm outline-none tracking-widest"
                  style={{
                    background: '#06110b',
                    border: '1px solid rgba(74,222,128,0.2)',
                    color: '#4ade80',
                    caretColor: '#4ade80',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(74,222,128,0.45)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(74,222,128,0.2)')}
                />
                {/* Key preview */}
                {cleanKey && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cleanKey.split('').map((ch, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center px-2 py-1 rounded font-mono-cipher text-xs"
                        style={{ background: 'rgba(74,222,128,0.07)', border: '1px solid rgba(74,222,128,0.15)' }}
                      >
                        <span style={{ color: KEYWORD_COLORS[i % KEYWORD_COLORS.length] }}>{ch}</span>
                        <span style={{ color: '#4a7a58', fontSize: '9px' }}>+{ALPHA.indexOf(ch)}</span>
                      </div>
                    ))}
                  </div>
                )}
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
                <div className="px-5 py-3 border-b" style={{ borderColor: 'rgba(74,222,128,0.1)', background: 'rgba(6,17,11,0.4)' }}>
                  <span className="font-mono-cipher text-xs tracking-widest" style={{ color: '#22c55e' }}>
                    ПОШАГОВЫЙ РАЗБОР · ключ: {cleanKey}
                  </span>
                </div>

                <div className="p-4 max-h-96 overflow-y-auto">
                  <div className="grid grid-cols-5 gap-1 mb-3 px-2">
                    {['БУКВА', 'ПОЗ.', 'КЛЮЧ', `${mode === 'encrypt' ? '+' : '−'}СДВИГ`, 'ИТОГ'].map((h) => (
                      <span key={h} className="font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>{h}</span>
                    ))}
                  </div>

                  <div className="space-y-1">
                    {steps.map((step, i) => {
                      const kColorIdx = step.isLetter ? step.keyIdx % cleanKey.length : 0
                      const kColor = KEYWORD_COLORS[kColorIdx % KEYWORD_COLORS.length]
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.025, duration: 0.2 }}
                          className="grid grid-cols-5 gap-1 px-2 py-1.5 rounded-lg"
                          style={{ background: step.isLetter ? 'rgba(74,222,128,0.04)' : 'transparent' }}
                        >
                          <span className="font-mono-cipher text-sm font-semibold" style={{ color: step.isLetter ? '#e5ffe9' : '#4a7a58' }}>
                            {step.original === ' ' ? '␣' : step.original}
                          </span>
                          <span className="font-mono-cipher text-xs" style={{ color: '#4a7a58' }}>
                            {step.isLetter ? `[${ALPHA.indexOf(step.original.toUpperCase())}]` : '—'}
                          </span>
                          <span className="font-mono-cipher text-xs font-semibold" style={{ color: step.isLetter ? kColor : '#4a7a58' }}>
                            {step.isLetter ? `${step.keyChar}(${step.keyShift})` : '—'}
                          </span>
                          <span className="font-mono-cipher text-xs" style={{ color: '#9cc9a8' }}>
                            {step.isLetter ? `→[${step.resultPos}]` : '—'}
                          </span>
                          <span
                            className="font-mono-cipher text-sm font-semibold"
                            style={{
                              color: step.isLetter ? '#4ade80' : '#4a7a58',
                              textShadow: step.isLetter ? '0 0 8px rgba(74,222,128,0.3)' : 'none',
                            }}
                          >
                            {step.result === ' ' ? '␣' : step.result}
                          </span>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!hasRun && (
            <div className="rounded-xl p-8 text-center" style={{ background: '#0f1713', border: '1px dashed rgba(74,222,128,0.1)' }}>
              <p className="font-mono-cipher text-sm" style={{ color: '#4a7a58' }}>
                Введи текст и ключевое слово, нажми кнопку
              </p>
            </div>
          )}
        </div>
      </div>
    </CipherLayout>
  )
}
