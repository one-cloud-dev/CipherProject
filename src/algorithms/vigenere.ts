import { ALPHABET_EN, isLetter, isUpperCase } from './shared'

function processVigenere(text: string, key: string, decrypt: boolean): string {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '') || 'A'
  let keyIdx = 0

  return text
    .split('')
    .map((char) => {
      if (!isLetter(char)) return char
      const alpha = isUpperCase(char) ? ALPHABET_EN : ALPHABET_EN.toLowerCase()
      const charIdx = alpha.indexOf(char)
      const keyShift = ALPHABET_EN.indexOf(cleanKey[keyIdx % cleanKey.length])
      keyIdx++
      const shift = decrypt ? -keyShift : keyShift
      return alpha[((charIdx + shift) % 26 + 26) % 26]
    })
    .join('')
}

export function vigenereEncrypt(text: string, key: string): string {
  return processVigenere(text, key, false)
}

export function vigenereDecrypt(text: string, key: string): string {
  return processVigenere(text, key, true)
}
