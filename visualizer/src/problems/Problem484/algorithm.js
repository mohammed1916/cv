// Find permutation (Problem 484). Start with 1..n+1 in order, then reverse each maximal run of D.
// A run covers positions i..j, where j is the first I after the run (or n). Reversing it puts the
// smallest available values first, which gives the lexicographically smallest permutation.
// Input: a string of I and D. The length bound (at least 1) is not verified against a cached
// statement: no local raw copy exists, so only the character set and non-emptiness are enforced.

export const phases = [
  { id: 'init', label: 'Start', description: 'Write the identity order 1..n+1 and begin at position 0.' },
  { id: 'scan', label: 'Scan pattern', description: 'Look at the pattern letter at the current position.' },
  { id: 'increase', label: 'Increase', description: 'An I keeps the identity order here, so move on.' },
  { id: 'extend', label: 'Extend descent', description: 'A D starts a run; extend it over every following D.' },
  { id: 'reverse', label: 'Reverse run', description: 'Reverse the positions covered by the run, inclusive of its I endpoint.' },
  { id: 'advance', label: 'Advance', description: 'Continue scanning from the I that ended the run.' },
  { id: 'done', label: 'Return', description: 'Return the permutation.' },
]

export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s === '') throw new Error('Enter a pattern of I and D letters, for example DDIID.')
  if (!/^[ID]+$/.test(s)) throw new Error('Use only the letters I and D.')
  return s
}

export function buildTrace(s) {
  const frames = []
  const n = s.length
  const perm = Array.from({ length: n + 1 }, (_, index) => index + 1)
  const push = fields => frames.push({ i: null, j: null, from: null, to: null, perm: [...perm], result: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: `Each letter of the pattern sits between two values, so ${n} letters need ${n + 1} values. The permutation must use every value from 1 to ${n + 1} once.`, message: `The pattern has ${n} letters, so the permutation has ${n + 1} values.` })
  push({ phase: 'init', activeLine: 3, why: 'Starting from the identity order gives the smallest values first. The pattern is then enforced by reversing only the runs that need a descent.', message: 'Start with the identity order 1 2 … n+1.' })
  let i = 0
  push({ phase: 'init', activeLine: 4, i, why: 'Scanning starts at position 0. Each pattern letter is checked once, in order, so every run is found exactly once.', message: 'Scanning starts at position 0.' })

  while (i < n) {
    push({ phase: 'scan', activeLine: 5, i, why: `The loop repeats while positions remain. Position ${i} is still unread, and its pattern letter decides whether a run starts here.`, compare: { left: { label: 'Position i', value: i }, right: { label: 'n', value: n }, op: '<', verdict: 'Still letters left, so keep scanning.' }, message: `Position ${i}: the pattern letter is ${s[i]}.` })
    if (s[i] === 'I') {
      i += 1
      push({ phase: 'increase', activeLine: 7, i: i - 1, why: `The letter at ${i - 1} is I, so the next value must be larger. The identity order already has that, so nothing is reversed and scanning moves on.`, message: `I keeps the order here; move to position ${i}.` })
    } else {
      let j = i
      push({ phase: 'extend', activeLine: 9, i, j, why: `The letter at ${i} is D, so the value here must be larger than the next one. A descent run starts at ${i}, and it must be reversed as a block.`, message: `A run of D starts at ${i}.` })
      while (j < n && s[j] === 'D') {
        j += 1
        push({ phase: 'extend', activeLine: 10, i, j, why: `The letter at ${j - 1} is also D, so the run continues. It now reaches position ${j}, and the run is not finished until a letter I appears.`, message: `Extend the run through position ${j}.` })
      }
      const reversed = perm.slice(i, j + 1).reverse()
      for (let k = 0; k < reversed.length; k++) perm[i + k] = reversed[k]
      push({ phase: 'reverse', activeLine: 11, i, j, from: i, to: j, why: `Reversing positions ${i} to ${j} puts the smallest available values first, which gives the lexicographically smallest order for this descent.`, message: `Reverse positions ${i} to ${j}: the run is now ${perm.slice(i, j + 1).join(' ')}.` })
      i = j
      push({ phase: 'advance', activeLine: 12, i, why: `The run ended at position ${i}, which is an I or the end. Scanning resumes there, so the next run is checked from this boundary.`, message: `Continue scanning at position ${i}.` })
    }
  }

  push({ phase: 'done', activeLine: 13, result: [...perm], why: `The loop stops here because position ${i} has reached n = ${n}. Every pattern letter has been handled, so the permutation is final.`, message: `Return the permutation ${perm.join(' ')}.` })
  return { input: s, result: [...perm], frames }
}

export const code = [
  'FUNCTION findPermutation(s)',
  '  n ← length(s)',
  '  perm ← [1, 2, …, n + 1]',
  '  i ← 0',
  '  WHILE i < n',
  '    IF s[i] = "I" THEN',
  '      i ← i + 1',
  '    ELSE',
  '      j ← i',
  '      WHILE j < n AND s[j] = "D": j ← j + 1',
  '      REVERSE perm[i..j] inclusive',
  '      i ← j',
  '  RETURN perm',
]

export const python = `def find_permutation(s):
    n = len(s)
    perm = list(range(1, n + 2))
    i = 0
    while i < n:
        if s[i] == 'I':
            i += 1
        else:
            j = i
            while j < n and s[j] == 'D':
                j += 1
            perm[i:j + 1] = reversed(perm[i:j + 1])
            i = j
    return perm`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 12, 12: 13, 13: 14 }
