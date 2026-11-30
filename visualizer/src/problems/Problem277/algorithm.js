// Candidate elimination with a hidden knows(a, b) oracle, then one verification pass.
export const phases = [
  { id: 'init', label: 'Start', description: 'Make person 0 the candidate.' },
  { id: 'compare', label: 'Ask knows(candidate, person)', description: 'If the candidate does not know this person, the candidate stays.' },
  { id: 'replace', label: 'Replace candidate', description: 'If the candidate knows this person, the old candidate cannot be the celebrity, so the person becomes the candidate.' },
  { id: 'verify', label: 'Verify', description: 'The candidate must know nobody, and everybody else must know the candidate.' },
  { id: 'done', label: 'Complete', description: 'Return the candidate, or -1 when verification fails.' },
]

// Input is a square 0/1 matrix (row a, column b = knows(a, b)) as a JSON array of rows.
// Visual limit: at most 100 people. The official bounds were not checked against a local raw statement (unverified).
export function parseInput(text) {
  let matrix
  try {
    matrix = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the matrix as a JSON array of rows, such as [[0,1],[0,0]].')
  }
  if (!Array.isArray(matrix) || matrix.length < 1) throw new Error('The matrix needs at least one row.')
  if (matrix.length > 100) throw new Error('Visual limit: at most 100 people.')
  matrix.forEach(row => {
    if (!Array.isArray(row) || row.length !== matrix.length) throw new Error('The matrix must be square.')
    row.forEach(value => {
      if (value !== 0 && value !== 1) throw new Error('Each entry must be 0 or 1.')
    })
  })
  return matrix
}

export function buildTrace(matrix) {
  const n = matrix.length
  const frames = []
  let calls = 0
  let asked = []
  // Each call to the hidden oracle is recorded in the frame that makes it.
  const knows = (a, b) => {
    const answer = matrix[a][b] === 1
    calls++
    asked.push({ a, b, answer })
    return answer
  }
  const push = fields => {
    frames.push({ n, calls, asked, ...fields })
    asked = []
  }

  let candidate = 0
  push({ phase: 'init', activeLine: 2, candidate, person: null, output: null, candidateKnows: null, personKnowsCandidate: null,
    why: `We do this step and repeat it until every person has been compared, then one check decides. Person 0 starts as the candidate because nobody has been compared yet.`,
    compare: null,
    message: `Start with person 0 as the candidate among ${n} people.` })

  for (let person = 1; person < n; person++) {
    const before = candidate
    const candidateKnows = knows(before, person)
    if (candidateKnows) {
      candidate = person
      push({ phase: 'replace', activeLine: 4, candidate, person, output: null, candidateKnows, personKnowsCandidate: null,
        why: `Ask knows(${before}, ${person}). It is true, so ${before} knows someone and cannot be the celebrity. ${person} becomes the candidate.`,
        compare: null,
        message: `knows(${before}, ${person}) is true, so ${before} cannot be the celebrity. Candidate = ${person}.` })
    } else {
      push({ phase: 'compare', activeLine: 4, candidate, person, output: null, candidateKnows, personKnowsCandidate: null,
        why: `Ask knows(${before}, ${person}). It is false, so ${before} does not know ${person}, and ${before} keeps the candidate role for now.`,
        compare: null,
        message: `knows(${before}, ${person}) is false, so candidate ${before} stays.` })
    }
  }

  for (let person = 0; person < n; person++) {
    if (person === candidate) {
      push({ phase: 'verify', activeLine: 6, candidate, person, output: null, candidateKnows: null, personKnowsCandidate: null,
        why: `Check person ${person} against the candidate ${candidate}. They are the same person, so the two checks are skipped.`,
        compare: { left: { label: 'Person', value: person }, right: { label: 'Candidate', value: candidate }, op: '=', verdict: 'Same person, so skip this one.' },
        message: `Person ${person} is the candidate, so there is nothing to check.` })
      continue
    }
    const candidateKnows = knows(candidate, person)
    if (candidateKnows) {
      push({ phase: 'done', activeLine: 6, candidate, person, output: -1, candidateKnows, personKnowsCandidate: null,
        why: `The loop stops here because knows(${candidate}, ${person}) is true. A celebrity knows nobody, so ${candidate} is not the celebrity and the answer is -1.`,
        compare: { left: { label: 'Person', value: person }, right: { label: 'Candidate', value: candidate }, op: '≠', verdict: 'Different people, and the candidate knows this one, so return -1.' },
        message: `knows(${candidate}, ${person}) is true, so ${candidate} knows someone and is not the celebrity. Return -1.` })
      return { input: matrix, result: -1, frames }
    }
    const personKnowsCandidate = knows(person, candidate)
    if (!personKnowsCandidate) {
      push({ phase: 'done', activeLine: 6, candidate, person, output: -1, candidateKnows, personKnowsCandidate,
        why: `The loop stops here because knows(${person}, ${candidate}) is false. Everyone must know the celebrity, so ${person} rules out ${candidate} and the answer is -1.`,
        compare: { left: { label: 'Person', value: person }, right: { label: 'Candidate', value: candidate }, op: '≠', verdict: 'Different people, and this one does not know the candidate, so return -1.' },
        message: `knows(${person}, ${candidate}) is false, so ${person} does not know the candidate. Return -1.` })
      return { input: matrix, result: -1, frames }
    }
    push({ phase: 'verify', activeLine: 6, candidate, person, output: null, candidateKnows, personKnowsCandidate,
      why: `The candidate ${candidate} knows nobody checked so far, and ${person} knows ${candidate}. Both checks pass, so keep verifying.`,
      compare: { left: { label: 'Person', value: person }, right: { label: 'Candidate', value: candidate }, op: '≠', verdict: 'Different people, and both checks pass.' },
      message: `${candidate} knows nobody checked so far, and ${person} knows ${candidate}.` })
  }

  push({ phase: 'done', activeLine: 7, candidate, person: null, output: candidate, candidateKnows: null, personKnowsCandidate: null,
    why: `The loop stops here because every person has been verified. ${candidate} knows nobody and everyone knows ${candidate}, so ${candidate} is the celebrity.`,
    compare: null,
    message: `Everyone knows ${candidate}, and ${candidate} knows nobody. Celebrity = ${candidate}.` })
  return { input: matrix, result: candidate, frames }
}

export const code = [
  'FUNCTION findCelebrity(n)',
  '  candidate ← 0',
  '  FOR person ← 1 TO n − 1 DO',
  '    IF knows(candidate, person) THEN candidate ← person',
  '  FOR person ← 0 TO n − 1 DO',
  '    IF person ≠ candidate AND (knows(candidate, person) OR NOT knows(person, candidate)) THEN RETURN −1',
  '  RETURN candidate',
]

export const python = `def find_celebrity(n):
    candidate = 0
    for person in range(1, n):
        if knows(candidate, person):
            candidate = person
    for person in range(n):
        if person != candidate and (knows(candidate, person) or not knows(person, candidate)):
            return -1
    return candidate`

// Pseudocode line -> Python line. Line 6 covers the verification test and its RETURN -1.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 9 }
