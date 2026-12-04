// Guided-story narration for Problem 1550. Pure JavaScript: no JSX, no DOM.
import { buildTrace } from './algorithm.js'

// Authored example inputs, one per requirement or edge scene that needs a concrete array.
export const EDGE_EXAMPLES = {
  'req-reset': [4, 7, 9, 6, 1, 3, 5],
  'edge-short': [9, 11],
  'edge-no-odds': [2, 4, -6, 0, 10],
  'edge-two-odds': [5, -3, 0, 7],
  'edge-negative-run': [-1, -7, -5, 2],
  'edge-late-run': [1, 3, 8, 5, 7, 9],
}

export const EDGE_LABELS = {
  'req-reset': 'Even value resets the run',
  'edge-short': 'Too short for a run',
  'edge-no-odds': 'No odd values',
  'edge-two-odds': 'Two odds then a reset',
  'edge-negative-run': 'Negative odd streak',
  'edge-late-run': 'Run after a reset',
}

const answerText = arr => `The answer for ${JSON.stringify(arr)} is ${buildTrace(arr).result}.`

// Static narration for problem, requirement, intuition, alternative and selection scenes.
const TEXT = {
  'problem-input': () => 'The input is a list of integers, each from -20 to 20, with between 1 and 20 values. Each integer is read exactly as given, so -3 and 3 are both odd.',
  'problem-output': () => 'The output is true when some three neighbouring values are all odd, and false otherwise. One odd value, or two odd values in a row, is not enough.',
  'req-neighbours': () => 'The three values must sit next to each other with no gap between them. Odd values that are spread apart do not count together.',
  'req-odd-test': () => 'A value is odd when its absolute value leaves remainder 1 after dividing by 2. That makes -7 odd and 0 even, so negative numbers need no special case.',
  'req-reset': () => `An even value breaks any chain of odd values, so the count restarts from zero. In this example the 6 cuts off the 7 and 9 before it. ${answerText(EDGE_EXAMPLES['req-reset'])}`,
  'edge-short': () => `An array with fewer than three values cannot hold three odd values in a row. Two odd values are still not enough. ${answerText(EDGE_EXAMPLES['edge-short'])}`,
  'edge-no-odds': () => `When no value is odd, every step resets the count and the count never reaches three. Even values of any size and sign are treated the same way. ${answerText(EDGE_EXAMPLES['edge-no-odds'])}`,
  'edge-two-odds': () => `Two odd values followed by an even one give a run of only two before the reset. The run must start over, so the later 7 begins a new chain of one. ${answerText(EDGE_EXAMPLES['edge-two-odds'])}`,
  'edge-negative-run': () => `Negative odd values count as odd, so -1, -7 and -5 form a run of three. The 2 at the end comes after the run has already been found. ${answerText(EDGE_EXAMPLES['edge-negative-run'])}`,
  'edge-late-run': () => `The 8 resets the count early, but the run that starts at the 5 still reaches three at the end. A late run must be found even after earlier resets. ${answerText(EDGE_EXAMPLES['edge-late-run'])}`,
  'intuition-chain': () => 'Only the length of the current chain of odd values matters for what comes next, not which values made it up. A chain of length three is the only event the answer depends on.',
  'intuition-counter': () => 'So one counter is enough: add one when a value is odd, and set it to zero when a value is even. Comparing the counter with three after each step answers the question.',
  'intuition-early-stop': () => 'Once the counter reaches three the answer is already known, so the rest of the array does not need to be read. The scan can stop at that index.',
  'alt-windows': () => 'Check each window of three neighbouring values directly, and return true if one has all odd values. This is also linear in practice, but it looks at every value up to three times instead of reusing the count from the previous position.',
  'alt-prefix': () => 'Build a prefix count of odd values, then ask whether any three-step difference equals 3. This is linear too, but it needs an extra array of length n + 1 that the single counter avoids.',
  'alt-string': () => 'Turn each value into the character 1 when odd and 0 when even, then search the string for 111. The idea matches the counter, but the string costs extra memory and an extra conversion pass.',
  'select-counter': () => 'Choose the single run counter. It uses one pass, one number of memory, and stops at three, which covers every requirement and edge case above.',
}

const IMPL = {
  'impl-start': { phase: 'start', why: 'Before reading anything, the run length is set to 0. Zero means no odd values are chained together yet.' },
  'impl-check': { phase: 'check', why: 'Look at the value at the current index and test whether it is odd. The test uses the absolute value, so negative numbers work too.' },
  'impl-extend': { phase: 'extend', why: 'An odd value continues the chain, so the run grows by one. The answer can only change once the run reaches three.' },
  'impl-reset': { phase: 'reset', why: 'An even value cannot be part of an odd chain, so the run goes back to 0. Earlier odd values no longer count.' },
  'impl-found': { phase: 'found', why: 'The run has reached 3, so three consecutive odd values end at this index. The answer is true and the loop stops early.' },
  'impl-done': { phase: 'done', why: 'Every value has been read and the run never reached 3. The answer is false.' },
}

export const IMPLEMENTATION_PHASES = Object.fromEntries(Object.entries(IMPL).map(([id, { phase }]) => [id, phase]))

// Returns the narration beats for one scene. Implementation scenes draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (IMPL[id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === IMPL[id].phase)
      .map(frame => ({ title: scene.title, narration: `${IMPL[id].why} ${frame.message}`, step: frame }))
  }
  const text = TEXT[id]
  if (!text) return [{ title: scene.title, narration: scene.title }]
  return [{ title: scene.title, narration: text() }]
}
