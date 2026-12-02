export const phases = [
  { id: 'start', label: 'Start', description: 'Read the target length n.' },
  { id: 'inspect', label: 'Parity', description: 'An odd n can use one letter. An even n needs a second letter with an odd count.' },
  { id: 'update', label: 'Build', description: 'Append the letters that give the required odd counts.' },
  { id: 'done', label: 'Complete', description: 'Every letter that appears has an odd frequency.' },
]

export function parseInput(text) {
  const value = JSON.parse(text)
  if (!value || !Number.isInteger(value.n) || value.n < 1 || value.n > 500) {
    throw new Error('Enter JSON like {"n":7} with an integer n from 1 to 500.')
  }
  return { n: value.n }
}

const CODE = [
  'function generateTheString(n) {',
  '  if (n % 2 === 1) {',
  "    return 'a'.repeat(n)",
  '  }',
  "  return 'a'.repeat(n - 1) + 'b'",
  '}',
]
const LINE = { start: 1, parity: 2, odd: 3, even: 5, done: 5 }

export function buildTrace(input) {
  const { n } = input
  const frames = []
  let out = ''
  frames.push({
    phase: 'start', activeLine: LINE.start,
    message: `Build a string of length ${n} where every letter that appears has an odd count.`,
    why: `The target length is ${n}. The string must be built to that exact length, and the parity of ${n} decides how many letters are needed.`,
    compare: null,
    snapshot: { out, n, rule: null },
  })
  frames.push({
    phase: 'inspect', activeLine: n % 2 === 1 ? LINE.parity : 5,
    message: n % 2 === 1
      ? `${n} is odd, so a single letter repeated ${n} times has an odd count.`
      : `${n} is even, so one letter cannot have an odd count alone. Use ${n - 1} copies of a (odd) and one b (odd).`,
    why: n % 2 === 1
      ? `A single letter repeated an odd number of times gives an odd count, so checking the parity of ${n} is enough to pick the one-letter answer.`
      : `An even length cannot be one letter with an odd count, so a second letter is needed to make the pair of odd counts.`,
    compare: { left: { label: 'n mod 2', value: n % 2 }, right: { label: 'Odd test', value: 1 }, op: '=',
      verdict: n % 2 === 1 ? 'The remainder is 1, so one letter is enough.' : 'The remainder is 0, so a second letter is needed.' },
    snapshot: { out, n, rule: n % 2 === 1 ? 'single' : 'pair' },
  })
  if (n % 2 === 1) {
    for (let k = 0; k < n; k++) {
      out += 'a'
      frames.push({
        phase: 'update', activeLine: LINE.odd,
        message: `Append a. The string now has ${out.length} of ${n} letters.`,
        why: `Every position gets the letter a, so the count of a grows by one each time. It reaches ${n}, which is odd, and no second letter is needed.`,
        compare: { left: { label: 'Letters placed before', value: k }, right: { label: 'Target length n', value: n }, op: '<',
          verdict: 'There is room left, so append another a.' },
        snapshot: { out, n, rule: 'single' },
      })
    }
  } else {
    for (let k = 0; k < n - 1; k++) {
      out += 'a'
      frames.push({
        phase: 'update', activeLine: LINE.even,
        message: `Append a. ${n - 1 - k} more a remain before the single b.`,
        why: `Filling a with n - 1 copies leaves exactly one position for b. Both counts will then be odd.`,
        compare: { left: { label: 'a placed before', value: k }, right: { label: 'Copies of a needed', value: n - 1 }, op: '<',
          verdict: 'More copies of a are needed before the b.' },
        snapshot: { out, n, rule: 'pair' },
      })
    }
    out += 'b'
    frames.push({
      phase: 'update', activeLine: LINE.even,
      message: `Append the single b. a has ${n - 1} copies (odd) and b has 1 (odd).`,
      why: `The a count has reached n - 1, which is odd because n is even. Adding one b gives b an odd count of 1, so both letters are odd.`,
      compare: { left: { label: 'a copies', value: n - 1 }, right: { label: 'Copies of a needed', value: n - 1 }, op: '=',
        verdict: 'All copies of a are placed, so the single b goes last.' },
      snapshot: { out, n, rule: 'pair' },
    })
  }
  frames.push({
    phase: 'done', activeLine: LINE.done,
    message: `Return ${out}. Each letter present has an odd count.`,
    why: `The string has length ${n} and every letter that appears has an odd count, so it meets the requirement.`,
    compare: null,
    snapshot: { out, n, rule: null },
  })
  return { input, result: out, frames }
}

export const code = CODE.map((text, index) => ({ line: index + 1, text }))

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 4, 6: 5 }

export const python = `def odd_count_string(n):
    if n % 2 == 1:
        return 'a' * n
    return 'a' * (n - 1) + 'b'`
