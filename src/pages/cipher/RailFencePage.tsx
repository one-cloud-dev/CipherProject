import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CIPHERS } from '@/data/ciphers'
import { CipherLayout } from '@/components/cipher/CipherLayout'
import { TheoryCard } from '@/components/cipher/TheoryCard'
import { CipherControls, type CipherMode } from '@/components/cipher/CipherControls'
import { CipherResult } from '@/components/cipher/CipherResult'
import { railFenceEncrypt, railFenceDecrypt } from '@/algorithms/railFence'

const cipher = CIPHERS.find((c) => c.id === 'rail-fence')!

const RAIL_COLORS = ['#4ade80', '#86efac', '#22c55e', '#a3e635', '#34d399', '#2dd4bf']

function buildFencePattern(text: string, rails: number): number[] {
  const pattern: number[] = []
  let rail = 0
  let dir = 1
  for (let i = 0; i < text.length; i++) {
    pattern.push(rail)
    if (rail === 0) dir = 1
    if (rail === rails - 1) dir = -1
    rail += dir
  }
  return pattern
}

export function RailFencePage() {
  const [text, setText] = useState('HELLOWORLD')
  const [rails, setRails] = useState(3)
  const [mode, setMode] = useState<CipherMode>('encrypt')
  const [result, setResult] = useState('')
  const [hasRun, setHasRun] = useState(false)
  const [runText, setRunText] = useState('')
  const [runRails, setRunRails] = useState(3)

  function handleRun() {
    const out = mode === 'encrypt' ? railFenceEncrypt(text, rails) : railFenceDecrypt(text, rails)
    setResult(out)
    setHasRun(true)
    setRunText(text)
    setRunRails(rails)
  }

  const pattern = hasRun ? buildFencePattern(runText, runRails) : []

  // Build grid: rows = rails, cols = text chars
  const gridRows: Array<Array<{ char: string; active: boolean; railIdx: number }>> = hasRun
    ? Array.from({ length: runRails }, (_, r) =>
        runText.split('').map((ch, ci) => ({
          char: ch,
          active: pattern[ci] === r,
          railIdx: r,
        }))
      )
    : []

  return (
    <CipherLayout cipher={cipher}>
      <TheoryCard
        title="Как работает Rail Fence"
        paragraphs={[
          'Буквы текста записываются не подряд, а зигзагом по нескольким «рельсам» (строкам). Затем строки читаются последовательно — сначала первый рельс, потом второй, и так далее.',
          'Например, «HELLOWORLD» на 3 рельсах: H и O на 1-м рельсе, E, O, L, D на 2-м, L, W, R, L на 3-м. Читаем: HO + EOLD + LWRL = HOELWRLDOL. Буквы не меняются — только их порядок.',
        ]}
        keyFact="Rail Fence — шифр перестановки: символы не заменяются, только переставляются по схеме «забора из жердей»"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <CipherControls
            text={text}
            onTextChange={setText}
            mode={mode}
            onModeChange={setMode}
            onRun={handleRun}
            placeholder="Например: HELLOWORLD"
            maxLength={40}
            settings={
              <div>
                <label className="font-mono-cipher text-xs tracking-widest mb-3 block" style={{ color: '#4a7a58' }}>
                  КОЛИЧЕСТВО РЕЛЬСОВ: <span style={{ color: '#4ade80' }}>{rails}</span>
                </label>
                <div className="flex gap-3">
                  {[2, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      onClick={() => setRails(n)}
                      className="w-10 h-10 rounded-lg font-mono-cipher text-sm font-semibold transition-all"
                      style={{
                        background: rails === n ? 'rgba(74,222,128,0.15)' : 'rgba(74,222,128,0.05)',
                        color: rails === n ? '#4ade80' : '#9cc9a8',
                        border: `1px solid ${rails === n ? 'rgba(74,222,128,0.4)' : 'rgba(74,222,128,0.1)'}`,
                      }}
                    >
                      {n}
                    </button>
                  ))}
                </div>

                {/* Rail color legend */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {Array.from({ length: rails }, (_, i) => (
                    <div key={i} className="flex items-center gap-1.5 font-mono-cipher text-xs">
                      <span
                        className="w-3 h-3 rounded-sm inline-block"
                        style={{ background: RAIL_COLORS[i % RAIL_COLORS.length] }}
                      />
                      <span style={{ color: '#9cc9a8' }}>Рельс {i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            }
          />
          <CipherResult result={result} mode={mode} />
        </div>

        <div>
          <AnimatePresence>
            {hasRun && gridRows.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl overflow-hidden"
                style={{ background: '#0f1713', border: '1px solid rgba(74,222,128,0.12)' }}
              >
                <div className="px-5 py-3 border-b" style={{ borderColor: 'rgba(74,222,128,0.1)', background: 'rgba(6,17,11,0.4)' }}>
                  <span className="font-mono-cipher text-xs tracking-widest" style={{ color: '#22c55e' }}>
                    СХЕМА ЗАБОРА · {runRails} рельса
                  </span>
                </div>

                <div className="p-5 overflow-x-auto">
                  {/* Fence grid */}
                  <div className="space-y-2 mb-6">
                    {gridRows.map((row, ri) => (
                      <motion.div
                        key={ri}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: ri * 0.08 }}
                        className="flex items-center gap-1"
                      >
                        <span
                          className="font-mono-cipher text-xs w-14 shrink-0"
                          style={{ color: RAIL_COLORS[ri % RAIL_COLORS.length] }}
                        >
                          Рельс {ri + 1}
                        </span>
                        <div className="flex gap-0.5">
                          {row.map((cell, ci) => (
                            <div
                              key={ci}
                              className="w-7 h-7 flex items-center justify-center rounded font-mono-cipher text-sm font-semibold"
                              style={{
                                background: cell.active
                                  ? `${RAIL_COLORS[ri % RAIL_COLORS.length]}18`
                                  : 'transparent',
                                color: cell.active
                                  ? RAIL_COLORS[ri % RAIL_COLORS.length]
                                  : 'transparent',
                                border: cell.active
                                  ? `1px solid ${RAIL_COLORS[ri % RAIL_COLORS.length]}40`
                                  : '1px solid transparent',
                                textShadow: cell.active
                                  ? `0 0 8px ${RAIL_COLORS[ri % RAIL_COLORS.length]}50`
                                  : 'none',
                              }}
                            >
                              {cell.active ? cell.char : '·'}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Read order */}
                  <div style={{ borderTop: '1px solid rgba(74,222,128,0.1)' }} className="pt-4">
                    <p className="font-mono-cipher text-xs mb-3" style={{ color: '#4a7a58' }}>
                      ПОРЯДОК ЧТЕНИЯ (по рельсам):
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {Array.from({ length: runRails }, (_, r) =>
                        runText.split('').filter((_, ci) => pattern[ci] === r).map((ch, i) => (
                          <span
                            key={`${r}-${i}`}
                            className="font-mono-cipher text-sm font-semibold w-7 h-7 flex items-center justify-center rounded"
                            style={{
                              color: RAIL_COLORS[r % RAIL_COLORS.length],
                              background: `${RAIL_COLORS[r % RAIL_COLORS.length]}12`,
                              border: `1px solid ${RAIL_COLORS[r % RAIL_COLORS.length]}30`,
                            }}
                          >
                            {ch}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!hasRun && (
            <div className="rounded-xl p-8 text-center" style={{ background: '#0f1713', border: '1px dashed rgba(74,222,128,0.1)' }}>
              <p className="font-mono-cipher text-sm" style={{ color: '#4a7a58' }}>
                Нажми кнопку — увидишь схему «забора» с распределением по рельсам
              </p>
            </div>
          )}
        </div>
      </div>
    </CipherLayout>
  )
}
