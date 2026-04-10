import { type ReactNode } from 'react'
import { Lock, Unlock } from 'lucide-react'

export type CipherMode = 'encrypt' | 'decrypt'

interface CipherControlsProps {
  text: string
  onTextChange: (v: string) => void
  mode: CipherMode
  onModeChange: (m: CipherMode) => void
  onRun: () => void
  settings?: ReactNode
  placeholder?: string
  maxLength?: number
}

export function CipherControls({
  text,
  onTextChange,
  mode,
  onModeChange,
  onRun,
  settings,
  placeholder = 'Введи текст...',
  maxLength = 200,
}: CipherControlsProps) {
  return (
    <div
      className="rounded-xl p-6 mb-6"
      style={{ background: '#0f1713', border: '1px solid rgba(74,222,128,0.12)' }}
    >
      {/* Mode toggle */}
      <div className="flex gap-2 mb-5">
        <button
          onClick={() => onModeChange('encrypt')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono-cipher text-xs tracking-wider transition-all"
          style={{
            background: mode === 'encrypt' ? 'rgba(74,222,128,0.15)' : 'rgba(74,222,128,0.04)',
            color: mode === 'encrypt' ? '#4ade80' : '#9cc9a8',
            border: `1px solid ${mode === 'encrypt' ? 'rgba(74,222,128,0.4)' : 'rgba(74,222,128,0.1)'}`,
          }}
        >
          <Lock size={12} />
          ШИФРОВАТЬ
        </button>
        <button
          onClick={() => onModeChange('decrypt')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono-cipher text-xs tracking-wider transition-all"
          style={{
            background: mode === 'decrypt' ? 'rgba(74,222,128,0.15)' : 'rgba(74,222,128,0.04)',
            color: mode === 'decrypt' ? '#4ade80' : '#9cc9a8',
            border: `1px solid ${mode === 'decrypt' ? 'rgba(74,222,128,0.4)' : 'rgba(74,222,128,0.1)'}`,
          }}
        >
          <Unlock size={12} />
          РАСШИФРОВАТЬ
        </button>
      </div>

      {/* Text input */}
      <div className="mb-5">
        <label className="font-mono-cipher text-xs tracking-widest mb-2 block" style={{ color: '#4a7a58' }}>
          ТЕКСТ
        </label>
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          maxLength={maxLength}
          placeholder={placeholder}
          rows={3}
          className="w-full rounded-lg px-4 py-3 font-mono-cipher text-sm resize-none outline-none transition-colors"
          style={{
            background: '#06110b',
            border: '1px solid rgba(74,222,128,0.15)',
            color: '#e5ffe9',
            caretColor: '#4ade80',
          }}
          onFocus={(e) => (e.target.style.borderColor = 'rgba(74,222,128,0.4)')}
          onBlur={(e) => (e.target.style.borderColor = 'rgba(74,222,128,0.15)')}
        />
        <div className="text-right font-mono-cipher text-xs mt-1" style={{ color: '#4a7a58' }}>
          {text.length}/{maxLength}
        </div>
      </div>

      {/* Cipher-specific settings */}
      {settings && <div className="mb-5">{settings}</div>}

      {/* Run button */}
      <button onClick={onRun} className="btn-primary w-full flex items-center justify-center gap-2">
        {mode === 'encrypt' ? <Lock size={15} /> : <Unlock size={15} />}
        {mode === 'encrypt' ? 'Зашифровать' : 'Расшифровать'}
      </button>
    </div>
  )
}
