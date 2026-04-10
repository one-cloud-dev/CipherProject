import { ALPHABET_EN, isLetter, isUpperCase } from './shared'

export function caesarEncrypt(text: string, shift: number): string {
  const s = ((shift % 26) + 26) % 26
  return text
    .split('')
    .map((char) => {
      if (!isLetter(char)) return char
      const alpha = isUpperCase(char) ? ALPHABET_EN : ALPHABET_EN.toLowerCase()
      const idx = alpha.indexOf(char)
      return alpha[(idx + s) % 26]
    })
    .join('')
}

export function caesarDecrypt(text: string, shift: number): string {
  return caesarEncrypt(text, -shift)
}
