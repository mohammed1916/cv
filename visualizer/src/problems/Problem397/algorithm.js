// Halve when even. When odd, pick whichever neighbour (n − 1 or n + 1) is divisible by 4 more often:
// n = 3 subtracts, otherwise n mod 4 = 1 subtracts and n mod 4 = 3 adds.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set steps = 0 with the starting value n.' },
  { id: 'check', label: 'Check n', description: 'Loop while n is not 1.' },
  { id: 'halve', label: 'Halve', description: 'An even n is divided by two.' },
  { id: 'subtract', label: 'Subtract 1', description: 'For an odd n, subtract 1 when n = 3 or n mod 4 = 1.' },
  { id: 'add', label: 'Add 1', description: 'For an odd n with n mod 4 = 3 (other than 3), add 1.' },
  { id: 'count', label: 'Count step', description: 'One replacement has been applied.' },
  { id: 'done', label: 'Done', description: 'n is 1, so steps is the minimum.' },
]

// Official constraints (unverified against local raw statement): 1 <= n <= 2^31 − 1.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('n must be a whole number.')
  const n = Number(raw)
  if (n < 1 || n > 2147483647) throw new Error('n must be between 1 and 2^31 − 1.')
  return n
}

export function buildTrace(start) {
  const frames = []
  let n = start
  let steps = 0
  const path = [n]
  const emit = (phase, activeLine, extra, message) => frames.push({
    phase, activeLine, n, steps, path: [...path], bits: n.toString(2),
    mod4: n % 4, choice: extra.choice ?? null, next: extra.next ?? null,
    minusOption: extra.minusOption ?? null, plusOption: extra.plusOption ?? null,
    why: extra.why ?? null, compare: extra.compare ?? null,
    message,
  })

  emit('init', 1, { why: `We do this step and repeat it until n reaches 1. Here n = ${n} and no steps have been spent yet.` }, `Start with n = ${n} and steps = 0.`)
  while (n !== 1) {
    emit('check', 3, {
      why: `Loop test: n = ${n} is not 1, so at least one more replacement is needed.`,
      compare: { left: { label: 'Current n', value: n }, right: { label: 'Target', value: 1 }, op: '≠', verdict: 'Different from 1, so keep going.' },
    }, `n = ${n} is not 1, so apply one replacement.`)
    if (n % 2 === 0) {
      const next = n / 2
      emit('halve', 4, {
        choice: 'halve', next,
        why: `${n} is even, so halving is the replacement that shrinks it fastest: ${n} / 2 = ${next}.`,
        compare: { left: { label: 'n mod 2', value: 0 }, right: { label: 'Even test', value: 0 }, op: '=', verdict: 'Even, so halve.' },
      }, `${n} is even: halve it to ${next}.`)
      n = next
    } else if (n === 3 || n % 4 === 1) {
      const next = n - 1
      emit('subtract', 5, {
        choice: 'subtract', next, minusOption: next, plusOption: n + 1,
        why: n === 3
          ? `n = 3 is the one special odd case: subtracting 1 leads to 2 and then 1 in two steps, while adding 1 gives 4 and needs one more halving.`
          : `${n} is odd with n mod 4 = 1, so ${next} = ${n} − 1 has more trailing zeros than ${n + 1}. Subtracting 1 gives ${next}.`,
        compare: { left: { label: 'n mod 4', value: n % 4 }, right: { label: 'Subtract when', value: 1 }, op: '=', verdict: n === 3 ? 'n = 3 is the special case, so subtract.' : 'Matches, so subtract 1.' },
      },
        n === 3 ? `n = 3 is a special case: subtract 1 to ${next}.` : `${n} mod 4 = 1: subtract 1 to ${next}, which has more trailing zeros than ${n + 1}.`)
      n = next
    } else {
      const next = n + 1
      emit('add', 6, {
        choice: 'add', next, minusOption: n - 1, plusOption: next,
        why: `${n} is odd with n mod 4 = 3, so ${next} = ${n} + 1 has more trailing zeros than ${n - 1}. Adding 1 gives ${next}.`,
        compare: { left: { label: 'n mod 4', value: n % 4 }, right: { label: 'Subtract when', value: 1 }, op: '≠', verdict: 'Not 1, so add 1 instead.' },
      },
        `${n} mod 4 = 3: add 1 to ${next}, which has more trailing zeros than ${n - 1}.`)
      n = next
    }
    steps += 1
    path.push(n)
    emit('count', 7, { why: `One replacement is finished, so steps grows to ${steps}. The loop test runs again with n = ${n}.` }, `Steps is now ${steps}. n = ${n}.`)
  }

  emit('done', 8, { why: `The loop stops here because n is 1, so no more replacements are needed. The minimum is ${steps} steps.` }, `n reached 1 after ${steps} steps.`)
  return { input: start, result: steps, frames }
}

export const code = [
  'FUNCTION integerReplacement(n)',
  '  steps ← 0',
  '  WHILE n ≠ 1',
  '    IF n is even THEN n ← n / 2',
  '    ELSE IF n = 3 OR n mod 4 = 1 THEN n ← n − 1',
  '    ELSE n ← n + 1',
  '    steps ← steps + 1',
  '  RETURN steps',
]

export const python = `def integer_replacement(n):
    steps = 0
    while n != 1:
        if n % 2 == 0:
            n //= 2
        elif n == 3 or n % 4 == 1:
            n -= 1
        else:
            n += 1
        steps += 1
    return steps`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 9, 7: 10, 8: 11 }
