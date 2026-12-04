// Pure learning-scene data for Problem 1542. No JSX here: the React scenes live in LearningScenes.jsx.

// Authored example inputs, one per edge scene. None of these come from a statement.
export const EDGE_EXAMPLES = [
  { sceneId: 'edge-single-digit', label: 'One digit', input: '5', answer: 1 },
  { sceneId: 'edge-repeated-digit', label: 'Repeated digit', input: '4444', answer: 4 },
  { sceneId: 'edge-all-distinct', label: 'Ten distinct digits', input: '9081726354', answer: 1 },
  { sceneId: 'edge-leading-zero', label: 'Zeros and one odd digit', input: '1000', answer: 3 },
  { sceneId: 'edge-even-whole', label: 'Whole string, all even', input: '3300', answer: 4 },
  { sceneId: 'edge-one-odd-whole', label: 'Whole string, one odd', input: '12123', answer: 5 },
]

const STATIC = {
  'problem-task': 'You receive a string of digits and must find the longest contiguous piece whose digits could be reordered into a palindrome. The result is a length, not the piece itself.',
  'problem-answer': 'The output is one integer. A single digit always qualifies, so any non-empty string has an answer of at least 1.',
  'req-digits-only': 'The input must be a string of 1 to 40 decimal digits. Other characters, an empty string, or a longer string are rejected before the trace starts. Leading zeros are allowed because each digit is treated as a symbol.',
  'req-palindrome-rule': 'A piece can be rearranged into a palindrome when at most one digit appears an odd number of times. Every other digit must come in pairs that mirror around the centre. The single odd digit, if there is one, sits in the middle.',
  'intuition-parity': 'Track the parity of each digit count as a 10-bit mask, where bit d is 1 when digit d has appeared an odd number of times. Each new digit flips only its own bit. A prefix whose mask has at most one bit set already satisfies the palindrome rule.',
  'intuition-difference': 'A piece between two prefixes has a mask equal to the XOR of their two masks. Equal masks mean every digit in between appears an even number of times. Masks that differ in exactly one bit mean one digit is odd, which is still allowed.',
  'intuition-earliest': 'For a fixed end position, a longer piece needs an earlier start. So for each mask only its first index is worth keeping. A lookup then returns the longest valid piece that ends here.',
  'alt-brute-force': 'Try every start and end and count the digits in each piece. That is about n squared pieces, each checked with ten counters. It is correct and fast enough for 40 digits, but it repeats work the masks avoid.',
  'alt-sliding-window': 'A sliding window does not work directly here. Adding one digit can make a window invalid, and adding another can make it valid again. The validity rule is not monotone, so the window cannot shrink safely.',
  'alt-prefix-table': 'Store one table from mask to first index, with at most 1024 possible masks. For each end, look up the current mask and the ten masks one bit away. That is a fixed eleven lookups per character.',
  'select-prefix-table': 'The chosen approach is the prefix-mask table. It makes one pass with eleven lookups per character. Storing the earliest index for each mask means every match gives the longest piece for that end.',
}

const EDGE_TEXT = {
  'edge-single-digit': ex => `The input ${ex.input} has one digit. One digit appears an odd number of times, which is allowed, so it qualifies alone. The answer is ${ex.answer}, so a single character is always valid.`,
  'edge-repeated-digit': ex => `The input ${ex.input} repeats one digit four times, an even count. Every count is even, so the whole string can be rearranged into a palindrome. The answer is ${ex.answer}, the full length.`,
  'edge-all-distinct': ex => `The input ${ex.input} uses ten different digits, so every count is one. Any two-digit piece has two odd counts and fails the rule. The answer is ${ex.answer}, which is a single digit.`,
  'edge-leading-zero': ex => `The input ${ex.input} has one 1 and three 0s. Zeros count like any other digit, so the piece "100" has one odd count and qualifies. The answer is ${ex.answer}.`,
  'edge-even-whole': ex => `The input ${ex.input} has two 3s and two 0s. All counts are even, so the entire string is a palindrome arrangement. The answer is ${ex.answer}.`,
  'edge-one-odd-whole': ex => `The input ${ex.input} has 1 twice, 2 twice, and 3 once. Only one digit has an odd count, so the whole string is allowed. The answer is ${ex.answer}, the full length.`,
}

// Implementation beats: the frame message first, then one or two fixed sentences that explain why the step matters.
const PHASE_WHY = {
  start: ['Storing only the first index of each mask is enough for later lookups.'],
  prefix: ['Only the bit for that digit changes, so the mask stays a compact summary of every count.'],
  check: ['The current mask and the ten masks one bit away are the only targets that can make a valid piece.', 'Every other mask would leave two or more odd counts.'],
  record: ['A longer piece replaces the best length, so the recorded value never decreases.'],
  done: ['The best length is the longest piece that passes the palindrome rule.', 'No later check found a longer piece.'],
}
const PHASE_EMPTY = 'This phase did not run for this input, because no earlier match improved the best length. The checks that did run are still shown in the walkthrough.'

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  if (id.startsWith('phase-')) {
    const phase = id.slice('phase-'.length)
    const frames = run.frames.filter(f => f.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: PHASE_EMPTY, step: null }]
    return frames.map(step => ({
      title: scene.title,
      narration: [step.message, ...(PHASE_WHY[phase] ?? [])].join(' '),
      step,
    }))
  }
  const ex = EDGE_EXAMPLES.find(e => e.sceneId === id)
  const text = ex ? EDGE_TEXT[id](ex) : STATIC[id]
  return [{ title: scene.title, narration: text ?? scene.title, step: null }]
}
