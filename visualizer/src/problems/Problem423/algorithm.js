// Rebuild the digits 0 to 9 from a jumbled string of their English words (zero, one, ... nine).
// Each digit has a letter that appears in no later-resolved word: z (zero), w (two), u (four),
// x (six), g (eight). Once those digits are counted, the shared letters of the others can be
// subtracted: o for one, h for three, f for five, s for seven, i for nine.
// Official constraints: 1 <= s.length <= 10^5, letters from e,g,f,i,h,o,n,s,r,u,t,w,v,x,z only,
// and s is guaranteed to be a valid jumbled string (verified against local-reference raw statement).

export const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const ALLOWED = new Set('eghifonsrutwvxz')

// Order in which the trace resolves each digit.
const UNIQUE = [
  { digit: 0, letter: 'z' },
  { digit: 2, letter: 'w' },
  { digit: 4, letter: 'u' },
  { digit: 6, letter: 'x' },
  { digit: 8, letter: 'g' },
]
const SHARED = [
  { digit: 1, letter: 'o', subtract: [0, 2, 4] },
  { digit: 3, letter: 'h', subtract: [8] },
  { digit: 5, letter: 'f', subtract: [4] },
  { digit: 7, letter: 's', subtract: [6] },
  { digit: 9, letter: 'i', subtract: [5, 6, 8] },
]

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the jumbled string. Digits are not known yet.' },
  { id: 'count_letters', label: 'Count letters', description: 'Count how many times each letter appears in the string.' },
  { id: 'unique', label: 'Unique letter', description: 'Each of zero, two, four, six and eight has a letter that no other digit word has. Its count is that digit count.' },
  { id: 'subtract', label: 'Subtract shared letters', description: 'After the unique digits are known, subtract the letters they use from the letter that identifies the next digit.' },
  { id: 'build', label: 'Build output', description: 'Append each digit as many times as its count, from 0 to 9.' },
  { id: 'done', label: 'Complete', description: 'Return the digits in increasing order.' },
]

function letterCounts(s) {
  const letters = {}
  for (const char of s) letters[char] = (letters[char] ?? 0) + 1
  return letters
}

// Counts of each digit, from letter totals only. Negative counts mean the string is not valid.
function solveCounts(letters) {
  const count = Array(10).fill(0)
  for (const { digit, letter } of UNIQUE) count[digit] = letters[letter] ?? 0
  for (const { digit, letter, subtract } of SHARED) {
    count[digit] = (letters[letter] ?? 0) - subtract.reduce((sum, other) => sum + count[other], 0)
  }
  return count
}

// Independent check that the counts spell exactly the letters of s, as whole words.
function spellsExactly(s, count) {
  const expected = {}
  count.forEach((times, digit) => {
    for (const char of WORDS[digit]) expected[char] = (expected[char] ?? 0) + times
  })
  const actual = letterCounts(s)
  const keys = new Set([...Object.keys(expected), ...Object.keys(actual)])
  return [...keys].every(key => (expected[key] ?? 0) === (actual[key] ?? 0))
}

export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s.length < 1 || s.length > 100000) throw new Error('The string needs between 1 and 100000 letters.')
  for (const char of s) {
    if (!ALLOWED.has(char)) throw new Error('Use only the letters that appear in the number words: e g f i h o n s r u t w v x z.')
  }
  const count = solveCounts(letterCounts(s))
  if (count.some(times => times < 0) || !spellsExactly(s, count)) {
    throw new Error('This string is not a valid jumbled string of the number words.')
  }
  return s
}

export function buildTrace(s) {
  const frames = []
  const letters = letterCounts(s)
  const count = Array(10).fill(0)
  const push = fields => frames.push({
    counts: [...count],
    letters: { ...letters },
    digit: null,
    output: '',
    why: '',
    compare: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 1, why: `The idea: each digit word has a letter that identifies it, so count the letters first, then resolve the digits in an order where each one is known by subtraction. Nothing is known yet for this string of ${s.length} letters.`, message: `Read "${s}", ${s.length} letters.` })
  push({ phase: 'count_letters', activeLine: 2, why: 'Count every letter once. The totals are the only input the rest of the method needs, so the order of the letters does not matter.', message: `Letter totals: ${Object.keys(letters).sort().map(c => `${c}=${letters[c]}`).join(', ')}.` })

  for (const { digit, letter } of UNIQUE) {
    count[digit] = letters[letter] ?? 0
    push({ phase: 'unique', activeLine: 3, digit,
      why: `The letter '${letter}' is in "${WORDS[digit]}" but in no other digit word that is still unresolved, so every '${letter}' belongs to ${digit}. The loop continues to the next unique letter.`,
      compare: { left: { label: `'${letter}' count`, value: count[digit] }, right: { label: 'Digit', value: digit }, op: '=', verdict: `So ${digit} appears ${count[digit]} time(s).` },
      message: `'${letter}' appears only in "${WORDS[digit]}": ${digit} = ${count[digit]}.` })
  }

  for (const { digit, letter, subtract } of SHARED) {
    const removed = subtract.reduce((sum, other) => sum + count[other], 0)
    const line = { 1: 4, 3: 5, 5: 6, 7: 7, 9: 8 }[digit]
    count[digit] = (letters[letter] ?? 0) - removed
    push({ phase: 'subtract', activeLine: line, digit,
      why: `'${letter}' also appears in digit words that are already known, so those copies are removed first. What is left of '${letter}' is exactly the copies of "${WORDS[digit]}".`,
      compare: { left: { label: `'${letter}' total`, value: letters[letter] ?? 0 }, right: { label: 'Used by known digits', value: removed }, op: '>=', verdict: `The difference is ${count[digit]}, the count of ${digit}.` },
      message: `'${letter}' total ${letters[letter] ?? 0}, minus ${removed} used by ${subtract.map(other => other).join(', ')}: ${digit} = ${count[digit]}.` })
  }

  let output = ''
  for (let digit = 0; digit <= 9; digit++) {
    output += String(digit).repeat(count[digit])
    push({ phase: 'build', activeLine: 9, digit, output,
      why: `The build loop appends ${digit} exactly ${count[digit]} time(s), because that is its count. The loop moves to digit ${digit + 1 <= 9 ? digit + 1 : 'after 9'}.`,
      compare: null,
      message: `Append ${digit} × ${count[digit]}. Output: "${output}".` })
  }

  push({ phase: 'done', activeLine: 9, digit: null, output,
    why: 'The loop stops here because all ten digits, 0 to 9, have been appended in increasing order.',
    message: `Done. ${output.length} digits: "${output}".` })
  return { input: s, result: output, frames }
}

export const code = [
  'FUNCTION originalDigits(s)',
  '  letters ← count of each letter in s',
  '  count[0], count[2], count[4], count[6], count[8] ← letters z, w, u, x, g',
  '  count[1] ← letters o − count[0] − count[2] − count[4]',
  '  count[3] ← letters h − count[8]',
  '  count[5] ← letters f − count[4]',
  '  count[7] ← letters s − count[6]',
  '  count[9] ← letters i − count[5] − count[6] − count[8]',
  '  RETURN each digit 0 to 9, repeated count[digit] times',
]

export const python = `def original_digits(s):
    letters = {}
    for c in s:
        letters[c] = letters.get(c, 0) + 1
    count = [0] * 10
    count[0] = letters.get('z', 0)
    count[2] = letters.get('w', 0)
    count[4] = letters.get('u', 0)
    count[6] = letters.get('x', 0)
    count[8] = letters.get('g', 0)
    count[1] = letters.get('o', 0) - count[0] - count[2] - count[4]
    count[3] = letters.get('h', 0) - count[8]
    count[5] = letters.get('f', 0) - count[4]
    count[7] = letters.get('s', 0) - count[6]
    count[9] = letters.get('i', 0) - count[5] - count[6] - count[8]
    return ''.join(str(d) * count[d] for d in range(10))`

// Pseudocode line -> Python line, so Python highlights follow the same resolution order.
export const pythonLineMap = { 1: 1, 2: 2, 3: 6, 4: 11, 5: 12, 6: 13, 7: 14, 8: 15, 9: 16 }
