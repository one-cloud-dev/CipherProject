export const ALPHABET_EN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export const ALPHABET_EN_LOWER = 'abcdefghijklmnopqrstuvwxyz'

export function isLetter(char: string): boolean {
  return /[a-zA-Z]/.test(char)
}

export function isUpperCase(char: string): boolean {
  return char === char.toUpperCase()
}
