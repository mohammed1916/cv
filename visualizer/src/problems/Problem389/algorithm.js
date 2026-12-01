export const phases = [
  { id: 'init', label: 'Start', description: 'Start the accumulator at 0. Equal characters cancel under XOR, so only the extra one should survive.' },
  { id: 'xor_s', label: 'XOR s', description: 'XOR each character of s into the accumulator.' },
  { id: 'xor_t', label: 'XOR t', description: 'XOR each character of t into the same accumulator; the pairs from s cancel again.' },
  { id: 'complete', label: 'Complete', description: 'The accumulator holds the code of the extra character.' },
]

// Official constraints (checked against the local cache, not copied here):
// 0 <= s.length <= 1000, t.length == s.length + 1, and both strings use lowercase letters.
export const MAX_S = 1000

export function parseInput(text) {
  // Input is two lines: s, then t. Escaped newlines typed into the box are accepted too.
  const raw = String(text ?? '').replace(/\\n/g, '\n')
  const cut = raw.indexOf('\n')
  if (cut < 0) throw new Error('Enter s on the first line and t on the second line.')
  const s = raw.slice(0, cut)
  const t = raw.slice(cut + 1)
  if (s.length > MAX_S) throw new Error(`s may have at most ${MAX_S} characters.`)
  if (t.length !== s.length + 1) throw new Error('t must be exactly one character longer than s.')
  if (!/^[a-z]*$/.test(s) || !/^[a-z]+$/.test(t)) throw new Error('s and t must use only lowercase letters a to z.')
  return { s, t }
}

export function buildTrace(parsed) {
  const { s, t } = parsed
  const frames = []
  let result = 0
  // Letters whose running count is odd. Their codes XOR to the accumulator at every step.
  const counts = new Map()
  const oddLetters = () => [...counts.entries()].filter(([, count]) => count % 2 === 1).map(([letter]) => letter).sort()
  const push = fields => frames.push({ sIndex: -1, tIndex: -1, letter: null, code: null, ...fields, result, odd: oddLetters() })

  push({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it for every character of s and t until none are left, so the accumulator ends holding only the extra letter. The accumulator starts at 0, the identity for XOR.', message: 'Start with result = 0.' })
  push({ phase: 'xor_s', activeLine: 3, why: `Now we loop over s, which has ${s.length} character(s). Each one is XORed into the accumulator.`, message: 'Begin the loop over s.' })
  for (let i = 0; i < s.length; i++) {
    const letter = s[i]
    const code = letter.charCodeAt(0)
    result ^= code
    counts.set(letter, (counts.get(letter) ?? 0) + 1)
    push({ phase: 'xor_s', activeLine: 4, sIndex: i, letter, code,
      why: `'${letter}' has code ${code}. XORing it in cancels any earlier copy of '${letter}' already in the accumulator, and the accumulator is now ${result}.`,
      message: `s[${i}] = '${letter}' (code ${code}): result ^= ${code}.` })
  }
  push({ phase: 'xor_t', activeLine: 5, why: `The loop over s has ended after ${s.length} character(s). Now we loop over t, the longer string. Its matching letters should cancel the ones from s.`, message: 'Begin the loop over t.' })
  for (let i = 0; i < t.length; i++) {
    const letter = t[i]
    const code = letter.charCodeAt(0)
    result ^= code
    counts.set(letter, (counts.get(letter) ?? 0) + 1)
    push({ phase: 'xor_t', activeLine: 6, tIndex: i, letter, code,
      why: `'${letter}' has code ${code}. If s also has this letter, the two copies cancel. The accumulator is now ${result}.`,
      message: `t[${i}] = '${letter}' (code ${code}): result ^= ${code}.` })
  }

  const answer = String.fromCharCode(result)
  push({ phase: 'complete', activeLine: 7, why: `The loop stops here because every character of t has been XORed in. Only the extra letter has no partner left, so the accumulator is ${result}, which is '${answer}'.`, message: `Done. Extra character: '${answer}' (code ${result}).` })
  return { input: parsed, result: answer, frames }
}

export const code = [
  'FUNCTION findTheDifference(s, t)',
  '  result ← 0',
  '  FOR EACH ch IN s',
  '    result ← result XOR code(ch)',
  '  FOR EACH ch IN t',
  '    result ← result XOR code(ch)',
  '  RETURN character(result)',
]

export const python = `def find_the_difference(s, t):
    result = 0
    for ch in s:
        result ^= ord(ch)
    for ch in t:
        result ^= ord(ch)
    return chr(result)`

// Pseudocode line n is Python line n.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
