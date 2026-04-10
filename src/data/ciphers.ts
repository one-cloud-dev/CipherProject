export type DifficultyLevel = 'easy' | 'medium' | 'hard'

export interface CipherInfo {
  id: string
  slug: string
  name: string
  nameEn: string
  shortDescription: string
  description: string
  difficulty: DifficultyLevel
  difficultyLabel: string
  era: string
  tags: string[]
  example: {
    input: string
    output: string
    label: string
  }
  route: string
}

export const CIPHERS: CipherInfo[] = [
  {
    id: 'caesar',
    slug: 'caesar',
    name: 'Шифр Цезаря',
    nameEn: 'Caesar Cipher',
    shortDescription: 'Каждая буква сдвигается на фиксированное число позиций в алфавите',
    description:
      'Один из простейших и наиболее известных методов шифрования. Использовался Юлием Цезарем для секретной переписки.',
    difficulty: 'easy',
    difficultyLabel: 'Легко',
    era: 'Древний Рим, ~50 до н.э.',
    tags: ['подстановка', 'моноалфавитный', 'классический'],
    example: {
      input: 'HELLO',
      output: 'KHOOR',
      label: 'сдвиг +3',
    },
    route: '/cipher/caesar',
  },
  {
    id: 'atbash',
    slug: 'atbash',
    name: 'Атбаш',
    nameEn: 'Atbash',
    shortDescription: 'Алфавит отражается зеркально: A↔Z, B↔Y, C↔X',
    description:
      'Один из древнейших шифров, упомянутый в Библии. Каждая буква заменяется симметрично противоположной в алфавите.',
    difficulty: 'easy',
    difficultyLabel: 'Легко',
    era: 'Древний Израиль, ~600 до н.э.',
    tags: ['подстановка', 'симметричный', 'классический'],
    example: {
      input: 'HELLO',
      output: 'SVOOL',
      label: 'зеркальный алфавит',
    },
    route: '/cipher/atbash',
  },
  {
    id: 'vigenere',
    slug: 'vigenere',
    name: 'Шифр Виженера',
    nameEn: 'Vigenère Cipher',
    shortDescription: 'Полиалфавитный шифр с ключевым словом для переменного сдвига',
    description:
      'Более сложный вариант шифра Цезаря. Каждая буква шифруется с разным сдвигом, определяемым ключевым словом.',
    difficulty: 'medium',
    difficultyLabel: 'Средне',
    era: 'Европа, XVI век',
    tags: ['полиалфавитный', 'ключевое слово', 'классический'],
    example: {
      input: 'HELLO',
      output: 'RIJVS',
      label: 'ключ: KEY',
    },
    route: '/cipher/vigenere',
  },
  {
    id: 'rail-fence',
    slug: 'rail-fence',
    name: 'Rail Fence',
    nameEn: 'Rail Fence Cipher',
    shortDescription: 'Текст записывается зигзагом по "рельсам", затем строки объединяются',
    description:
      'Шифр перестановки: буквы не заменяются, а переставляются в определённом порядке по схеме "забора из жердей".',
    difficulty: 'medium',
    difficultyLabel: 'Средне',
    era: 'XIX–XX век',
    tags: ['перестановка', 'геометрический', 'классический'],
    example: {
      input: 'HELLOWORLD',
      output: 'HOLELWRDLO',
      label: '3 рельса',
    },
    route: '/cipher/rail-fence',
  },
]

export const CIPHER_IDS = CIPHERS.map((c) => c.id)
