// Two-variable rolling DP: one = ways to reach the newest step, two = ways to reach the step before it.
export const phases = [
  { id: 'init', label: 'Base cases', description: 'Step 0 and step 1 each have one way, so one = 1 and two = 1.' },
  { id: 'loop', label: 'Next step', description: 'Each step after the second is reached by one more climb of one or two steps.' },
  { id: 'temp', label: 'Save old one', description: 'Keep the current ways to reach the newest step before it is overwritten.' },
  { id: 'add', label: 'Add routes', description: 'The new newest step has ways = old one + two: ending in a 1-step climb or a 2-step climb.' },
  { id: 'shift', label: 'Shift window', description: 'The saved value becomes the ways to reach the step before the newest one.' },
  { id: 'done', label: 'Complete', description: 'After n - 1 steps of the loop, one holds the ways to reach step n.' },
]

// Official constraint: 1 <= n <= 45. Input is a single integer.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^-?\d+$/.test(trimmed)) throw new Error('n must be a whole number between 1 and 45.')
  const n = Number(trimmed)
  if (n < 1 || n > 45) throw new Error('n must be between 1 and 45.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const known = Array.from({ length: n + 1 }, () => null)
  let one = 1
  let two = 1
  known[0] = 1
  known[1] = 1
  const push = fields => frames.push({ why: null, compare: null, ...fields, one, two, known: [...known] })

  push({ phase: 'init', k: 1, temp: null, activeLine: 3, why: 'Step 0 and step 1 can each be reached in exactly one way, so the rolling pair starts at one = 1 (step 1) and two = 1 (step 0).', message: 'Start with one = 1 (ways to reach step 1) and two = 1 (ways to reach step 0).' })

  for (let i = 0; i < n - 1; i++) {
    const k = i + 2
    push({ phase: 'loop', k, temp: null, activeLine: 4, why: `Step ${k} is reached from step ${k - 1} (one step) or step ${k - 2} (two steps), so the loop must run for it.`, compare: { left: { label: 'Loop counter i', value: i }, right: { label: 'n − 1', value: n - 1 }, op: '<', verdict: 'Still below n − 1, so another step is computed.' }, message: `Compute the ways to reach step ${k}.` })
    const temp = one
    push({ phase: 'temp', k, temp, activeLine: 5, why: `The next line overwrites one = ${temp}, which is the ways to reach step ${k - 1}, so it is saved in temp first.`, message: `Save temp = one = ${temp}.` })
    one = temp + two
    known[k] = one
    push({ phase: 'add', k, temp, activeLine: 6, why: `Step ${k} can end in a 1-step climb from step ${k - 1} (${temp} ways) or a 2-step climb from step ${k - 2} (${two} ways).`, message: `one = temp + two = ${temp} + ${two} = ${one}, the ways to reach step ${k}.` })
    two = temp
    push({ phase: 'shift', k, temp, activeLine: 7, why: `Step ${k} is now done, so step ${k - 1} (${temp} ways) becomes the "two" value for the next round.`, message: `two = temp = ${temp}, the ways to reach step ${k - 1}.` })
  }

  push({ phase: 'done', k: n, temp: null, activeLine: 8, why: `The loop has filled step ${n}, and one = ${one} is the number of ways to reach the top.`, compare: { left: { label: 'Loop counter i', value: n - 1 }, right: { label: 'n − 1', value: n - 1 }, op: '=', verdict: 'The loop has finished, so one is the answer.' }, message: `Loop finished. Return one = ${one}, the ways to reach step ${n}.` })
  return { input: n, result: one, frames }
}

export const code = [
  'FUNCTION climbStairs(n)',
  '  // one and two hold the ways for the two most recent steps',
  '  one ← 1, two ← 1',
  '  FOR i ← 1 TO n − 1 DO',
  '    temp ← one',
  '    one ← temp + two',
  '    two ← temp',
  '  RETURN one',
]

export const python = `def climb_stairs(n):
    one, two = 1, 1
    for _ in range(n - 1):
        temp = one
        one = temp + two
        two = temp
    return one`

// Pseudocode line -> Python line. Line 2 is a comment with no Python counterpart, so it maps to the def line.
export const pythonLineMap = { 1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 7 }
