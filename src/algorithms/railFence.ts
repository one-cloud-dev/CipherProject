export function railFenceEncrypt(text: string, rails: number): string {
  if (rails < 2) return text
  const fence: string[][] = Array.from({ length: rails }, () => [])
  let rail = 0
  let direction = 1

  for (const char of text) {
    fence[rail].push(char)
    if (rail === 0) direction = 1
    if (rail === rails - 1) direction = -1
    rail += direction
  }

  return fence.flat().join('')
}

export function railFenceDecrypt(cipher: string, rails: number): string {
  if (rails < 2) return cipher
  const len = cipher.length
  const pattern = buildPattern(len, rails)
  const result = new Array<string>(len)

  let idx = 0
  for (let r = 0; r < rails; r++) {
    for (let i = 0; i < len; i++) {
      if (pattern[i] === r) {
        result[i] = cipher[idx++]
      }
    }
  }

  return result.join('')
}

function buildPattern(len: number, rails: number): number[] {
  const pattern: number[] = []
  let rail = 0
  let direction = 1
  for (let i = 0; i < len; i++) {
    pattern.push(rail)
    if (rail === 0) direction = 1
    if (rail === rails - 1) direction = -1
    rail += direction
  }
  return pattern
}
