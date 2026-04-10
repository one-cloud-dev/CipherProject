import { ALPHABET_EN, isLetter, isUpperCase } from './shared'

export function atbashEncrypt(text: string): string {
  return text
    .split('')
    .map((char) => {
      if (!isLetter(char)) return char
      const alpha = isUpperCase(char) ? ALPHABET_EN : ALPHABET_EN.toLowerCase()
      const idx = alpha.indexOf(char)
      return alpha[25 - idx]
    })
    .join('')
}

// Atbash is its own inverse
export const atbashDecrypt = atbashEncrypt
