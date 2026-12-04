// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (not taken from any problem statement). Each entry is a complete, valid input.
export const edgeExamples = {
  noRequirement: { s: 'cbad', k: 2, letter: 'd', repetition: 0 },
  wholeString: { s: 'bcab', k: 4, letter: 'b', repetition: 2 },
  singleSlot: { s: 'cab', k: 1, letter: 'c', repetition: 1 },
  allSlotsRequired: { s: 'bbbb', k: 2, letter: 'b', repetition: 2 },
  lateRequired: { s: 'bacz', k: 2, letter: 'z', repetition: 1 },
  skipSmallest: { s: 'cbad', k: 3, letter: 'd', repetition: 1 },
}

// Each edge-case scene names the example that shows it. Two scenes may share one example.
export const EDGE_SCENES = {
  'edge-no-requirement': {
    example: 'noRequirement',
    text: 'With repetition zero, the required letter imposes nothing. The answer is then the plain smallest subsequence of length k.',
  },
  'edge-whole-string': {
    example: 'wholeString',
    text: 'When k equals the length of s, the only candidate is the whole string. Every deletion is forbidden, so the answer cannot drop a character.',
  },
  'edge-single-slot': {
    example: 'singleSlot',
    text: 'When k is one, the single character must itself be the required letter when at least one copy is needed.',
  },
  'edge-all-slots-required': {
    example: 'allSlotsRequired',
    text: 'When the repetition equals k, every answer slot must hold the required letter. The answer is made only of that letter.',
  },
  'edge-repeated-letters': {
    example: 'allSlotsRequired',
    text: 'A string of one repeated letter has many equal copies. Choosing which copies to keep changes only the positions, not the letters.',
  },
  'edge-late-required': {
    example: 'lateRequired',
    text: 'If the required letter only appears near the end, the early slots must leave room for it. Taking too many early characters would push it out.',
  },
  'edge-required-exhausted': {
    example: 'lateRequired',
    text: 'When the repetition equals the number of copies in s, every copy is needed and none may be skipped. The check for remaining copies must count exactly.',
  },
  'edge-skip-smallest': {
    example: 'skipSmallest',
    text: 'The smallest letter may not be usable at the first slot. If taking it leaves too few characters for the rest, the greedy choice moves on to the next letter.',
  },
}

// Teaching sentence for each trace phase. The frame message is appended as the concrete operation.
const PHASE_TEXT = {
  start: 'The trace starts by fixing the targets: the answer length and how many copies of the required letter it must contain.',
  position: 'Each answer slot tries letters from a to z and keeps the first one that can still be completed.',
  pick: 'The copy taken is the earliest one that still leaves enough characters and required copies after it.',
  done: 'Every slot is filled, so the answer is returned.',
}

const WALKTHROUGH_TITLE = 'Complete execution'

const INTUITION_TEXT = {
  'earliest-copy': 'For a chosen letter, the earliest copy in s leaves the most characters after it. That gives the rest of the answer the most room.',
  'letters-in-order': 'The answer is built left to right, so each slot is decided before the next. A smaller letter at an earlier slot always wins over anything later.',
  'reserve-slots': 'Each slot must leave room for the characters and required copies still to come. Without that reserve, a greedy pick can make the answer impossible.',
}

const ALTERNATIVE_TEXT = {
  'brute-force-subsets': 'Trying every subset of positions of size k finds the answer directly. It is correct, but the number of subsets grows exponentially with the length of s.',
  'monotonic-stack': 'A stack that pops larger letters is a common shortcut for smallest-subsequence problems. Here the pops must also respect the required copies, so the stack alone is not enough.',
  'suffix-count-check': 'Counting the required letter in each suffix answers one question quickly: can enough copies still follow this position? That count is the feasibility check.',
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id

  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: WALKTHROUGH_TITLE, narration: step.message, step }))
  }

  if (id === 'input-output') {
    const base = 'The input is a string s of 1 to 30 lowercase letters, an answer length k, one lowercase letter, and a repetition count. The output is the smallest subsequence of length k that contains that letter at least that many times.'
    const current = run ? ` For the current input, s is "${run.input.s}", k is ${run.input.k}, the letter is ${run.input.letter}, and the repetition is ${run.input.repetition}.` : ''
    return [{ title: scene.title, narration: base + current }]
  }

  if (id === 'expected-answer') {
    if (!run) return []
    return [{ title: scene.title, narration: `For the current input the answer is "${run.result}". It has length k and contains the required letter at least the requested number of times.` }]
  }

  if (id === 'required-letter-rule') {
    return [{ title: scene.title, narration: 'The answer must contain the required letter at least the given number of times, and it must still be the smallest such subsequence. Both constraints are checked for every slot. Letters that cannot satisfy both are rejected.' }]
  }

  if (EDGE_SCENES[id]) {
    const { example, text } = EDGE_SCENES[id]
    const input = edgeExamples[example]
    const { result } = buildTrace(input)
    return [{ title: scene.title, narration: `${text} For the example s "${input.s}", k ${input.k}, letter ${input.letter}, repetition ${input.repetition}, the answer is "${result}".` }]
  }

  if (INTUITION_TEXT[id]) return [{ title: scene.title, narration: INTUITION_TEXT[id] }]
  if (ALTERNATIVE_TEXT[id]) return [{ title: scene.title, narration: ALTERNATIVE_TEXT[id] }]

  if (id === 'chosen-strategy') {
    return [{ title: scene.title, narration: 'The chosen method fills each slot with the smallest letter that still has a valid completion. It takes the earliest copy of that letter and checks the remaining characters and required copies before accepting it.' }]
  }

  if (PHASE_TEXT[id]) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === id)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${PHASE_TEXT[id]} This run has no ${id} step, so the scene only describes the phase.` }]
  }

  return [{ title: scene.title, narration: scene.title }]
}
