// Walk i from 1 to n. Test divisibility by 15 first, then by 3, then by 5, so a number divisible by
// both three and five gets the combined label instead of either single label.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty answer list and i = 1.' },
  { id: 'check', label: 'Check divisors', description: 'Compute i mod 3 and i mod 5 for the current number. Both are zero for multiples of 15.' },
  { id: 'fizzbuzz', label: 'FizzBuzz', description: 'Divisible by both 3 and 5: add the combined label.' },
  { id: 'fizz', label: 'Fizz', description: 'Divisible by 3 only: add "Fizz".' },
  { id: 'buzz', label: 'Buzz', description: 'Divisible by 5 only: add "Buzz".' },
  { id: 'number', label: 'Number', description: 'Divisible by neither: add the number as text.' },
  { id: 'done', label: 'Complete', description: 'Return the list with one entry for each number from 1 to n.' },
]

// Official constraint (verified against the cached statement): 1 <= n <= 10^4.
// The trace is capped at 100 numbers for playback; the solver itself accepts the full range.
const VISUAL_LIMIT = 100

export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^[0-9]+$/.test(trimmed)) throw new Error('Enter n as a whole number.')
  const n = Number(trimmed)
  if (n < 1 || n > 10000) throw new Error('n must be from 1 to 10000.')
  if (n > VISUAL_LIMIT) throw new Error(`Visual limit: n can be at most ${VISUAL_LIMIT} for the playback.`)
  return n
}

export function buildTrace(n) {
  const frames = []
  const answer = []
  const push = fields => frames.push({ i: 0, rem3: null, rem5: null, label: null, results: [...answer], ...fields })

  push({ phase: 'init', activeLine: 2, message: `Start with an empty list for 1 to ${n}.` })

  for (let i = 1; i <= n; i++) {
    const rem3 = i % 3
    const rem5 = i % 5
    push({ i, rem3, rem5, phase: 'check', activeLine: 4, message: `${i}: remainder ${rem3} mod 3 and ${rem5} mod 5.` })

    let label
    if (rem3 === 0 && rem5 === 0) {
      label = 'FizzBuzz'
      answer.push(label)
      push({ i, rem3, rem5, label, phase: 'fizzbuzz', activeLine: 4, message: `${i} is divisible by 15, so add "FizzBuzz".` })
    } else if (rem3 === 0) {
      label = 'Fizz'
      answer.push(label)
      push({ i, rem3, rem5, label, phase: 'fizz', activeLine: 5, message: `${i} is divisible by 3, so add "Fizz".` })
    } else if (rem5 === 0) {
      label = 'Buzz'
      answer.push(label)
      push({ i, rem3, rem5, label, phase: 'buzz', activeLine: 6, message: `${i} is divisible by 5, so add "Buzz".` })
    } else {
      label = String(i)
      answer.push(label)
      push({ i, rem3, rem5, label, phase: 'number', activeLine: 7, message: `${i} has no shared divisor here, so add "${label}".` })
    }
  }

  push({ i: n, phase: 'done', activeLine: 8, message: `Done. ${answer.length} entries.` })
  return { input: n, result: [...answer], frames }
}

export const code = [
  'FUNCTION fizzBuzz(n)',
  '  answer ← empty list',
  '  FOR i ← 1 TO n',
  '    IF i mod 3 = 0 AND i mod 5 = 0 THEN ADD "FizzBuzz"',
  '    ELSE IF i mod 3 = 0 THEN ADD "Fizz"',
  '    ELSE IF i mod 5 = 0 THEN ADD "Buzz"',
  '    ELSE ADD str(i)',
  '  RETURN answer',
]

export const python = `def fizz_buzz(n):
    answer = []
    for i in range(1, n + 1):
        if i % 3 == 0 and i % 5 == 0:
            answer.append("FizzBuzz")
        elif i % 3 == 0:
            answer.append("Fizz")
        elif i % 5 == 0:
            answer.append("Buzz")
        else:
            answer.append(str(i))
    return answer`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8, 7: 11, 8: 12 }
