// Add digits: repeatedly replace the number with the sum of its decimal digits until one digit remains.
// The official range 0 <= num <= 2^31 - 1 is checked against the local statement.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with the given number.' },
  { id: 'check', label: 'Check length', description: 'While the number has two or more digits, another digit-sum round is needed.' },
  { id: 'sum', label: 'Add digit', description: 'Add the next decimal digit to the running total.' },
  { id: 'replace', label: 'Replace', description: 'The total becomes the new number for the next round.' },
  { id: 'done', label: 'Complete', description: 'The number is a single digit, so it is the answer.' },
]

export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('Enter one non-negative integer.')
  const num = Number(trimmed)
  if (num > 2147483647) throw new Error('The problem allows at most 2^31 − 1.')
  return num
}

export function buildTrace(num) {
  const frames = []
  const history = [num]
  let current = num
  const digitsOf = value => String(value).split('').map(Number)
  const snap = fields => frames.push({ index: -1, running: null, num: current, digits: digitsOf(current), history: [...history], ...fields })

  snap({ phase: 'init', activeLine: 1, compare: null,
    why: `We add the digits of the number and repeat until one digit is left. Here we start with ${num}.`,
    message: `Start with ${num}.` })
  for (;;) {
    const twoOrMore = current >= 10
    snap({ phase: 'check', activeLine: 2,
      compare: { left: { label: 'Current number', value: current }, right: { label: 'Two-digit threshold', value: 10 }, op: twoOrMore ? '>=' : '<', verdict: twoOrMore ? 'Two or more digits, so another round runs.' : 'One digit, so the loop stops.' },
      why: twoOrMore
        ? `${current} has ${digitsOf(current).length} digits, so it is at least 10 and another digit-sum round is needed.`
        : `The loop stops here because ${current} is below 10 and has only one digit.`,
      message: twoOrMore ? `${current} has ${digitsOf(current).length} digits, so sum them.` : `${current} is a single digit, so stop.` })
    if (current < 10) break
    const digits = digitsOf(current)
    let total = 0
    digits.forEach((digit, index) => {
      total += digit
      snap({ phase: 'sum', activeLine: 4, index, running: total, compare: null,
        why: `Digit ${digit} is position ${index + 1} of ${digits.length} in ${current}. The running total becomes ${total}.`,
        message: `Add digit ${digit}: running total ${total}.` })
    })
    current = total
    history.push(current)
    snap({ phase: 'replace', activeLine: 5, running: total, compare: null,
      why: `The digit sum of this round is ${total}. It replaces the number, so the next round starts from ${total}.`,
      message: `The digit sum is ${total}; it replaces the number.` })
  }
  snap({ phase: 'done', activeLine: 6, compare: null,
    why: `Return ${current}. It is the only digit left, so it is the answer.`,
    message: `Single digit ${current}: the answer.` })
  return { input: num, result: current, frames }
}

export const code = [
  'FUNCTION addDigits(num)',
  '  WHILE num ≥ 10 DO',
  '    total ← 0',
  '    FOR EACH digit IN decimal digits of num: total ← total + digit',
  '    num ← total',
  '  RETURN num',
]

export const python = `def add_digits(num):
    while num >= 10:
        total = 0
        for digit in str(num):
            total += int(digit)
        num = total
    return num`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7 }
