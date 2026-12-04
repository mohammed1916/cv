// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Inputs authored for the teaching scenes. They are not copied from any problem statement.
export const edgeExamples = {
  leadingZero: '0812',
  zeroInside: '1003',
  repeated: '1111',
  shorterPrevious: '912',
  equalLength: '2121',
  decreasing: '21',
}

const DEFAULT_NUM = '1234'

export const solve = num => buildTrace(parseInput(num)).result

// Edge-case scenes: each one explains a rule and, where an example exists, states its answer.
const EDGE = {
  'edge-leading-zero': { example: 'leadingZero', text: 'A number cannot start with 0, so when the first digit is 0 no first number can be formed. Every partition fails at the very first cut.' },
  'edge-zero-inside': { example: 'zeroInside', text: 'A 0 may sit inside a positive number, but it can never begin one. Every cut must avoid starting a piece on a 0, so only the whole string survives here.' },
  'edge-repeated-digits': { example: 'repeated', text: 'The list is non-decreasing, not strictly increasing, so equal neighbours are allowed. Pieces such as 1, 1, 11 and 11, 11 both count as separate lists.' },
  'edge-shorter-previous': { example: 'shorterPrevious', text: 'Without leading zeros, a number with fewer digits is always smaller. The cut 9 then 12 is therefore valid with no digit comparison needed.' },
  'edge-equal-length': { example: 'equalLength', text: 'When the previous number has the same length, its digits must be compared one by one. Equal values pass, so 21 then 21 counts, while 2 then 121 counts because 2 is shorter.' },
  'edge-decreasing': { example: 'decreasing', text: 'A later number smaller than the earlier one breaks the rule. In 21, the cut 2 then 1 is rejected, so only the whole string remains.' },
  'edge-single-digit': { text: 'A single nonzero digit forms exactly one list, the digit itself. No cut is possible, so the answer is 1.', answer: 1 },
  'edge-input-limit': { text: 'The official limit is much larger, but this visualizer accepts only 1 to 12 digits so every table fits on screen. A longer string is rejected by the input parser before any step runs.' },
}

const TEXT = {
  'input-output': 'The input is a string of digits, from 1 to 12 digits in this visualizer. The output is how many ways it can be cut into positive, non-decreasing numbers without leading zeros.',
  'intuition-last-number': 'Fix the last number by its start position i and its length len. The count for that choice depends only on the cuts made before it, so one table cell can store it.',
  'intuition-previous-number': 'The number just before the last one must not be larger than it. A shorter predecessor is always smaller, so only an equal-length predecessor needs a digit comparison.',
  'intuition-prefix-sums': 'Every shorter predecessor length contributes to the same running total. A prefix sum adds those counts in one step instead of looping over them again.',
  'alt-enumerate': 'The simplest method tries every cut of the string and checks the rules. It is correct, but the number of cuts doubles with each extra digit.',
  'alt-direct-compare': 'A table can store the ways for each start and length and compare the predecessor directly. This is clear, but summing every shorter predecessor one by one makes the work grow too fast for longer strings.',
  'alt-prefix-sums': 'The table also keeps a prefix sum of the ways over shorter predecessors. Each start then costs linear work, and only the equal-length comparison remains per cell.',
  'chosen-strategy': 'Fill a table of ways indexed by the start of the last number and its length, using prefix sums for shorter predecessors. Then add the cells that reach the final digit.',
}

// Explains one trace frame from the implementation table, using the digits it refers to.
function narrateFrame(step, num) {
  if (step.phase === 'done' && step.start === -1 && step.len === -1 && step.result === 0 && num[0] === '0') {
    return ['The first digit is 0, so no positive number can begin the string.', step.message].join(' ')
  }
  if (step.phase === 'done') {
    return ['Each term f[i][n - i] counts the lists whose last number runs to the final digit.', 'The answer adds those terms modulo 1000000007.', step.message].join(' ')
  }
  const { start, len } = step
  if (len === 0) {
    return [`Position ${start} holds 0, so no number can start there.`, 'No ways are added for this start.', step.message].join(' ')
  }
  const piece = num.slice(start, start + len)
  const p = start - len
  const lines = [`The last number starts at position ${start} with length ${len}, so it is ${piece}.`,
    `Shorter predecessors are always smaller, so the running total over them is added.`]
  if (p >= 0) {
    const before = num.slice(p, p + len)
    const ok = before <= piece
    lines.push(`The equal-length predecessor ${before} is ${ok ? 'not larger than' : 'larger than'} ${piece}, so its ways ${ok ? 'are added' : 'are skipped'}.`)
  }
  lines.push(step.message)
  return lines.join(' ')
}

// One beat per trace frame for the implementation scenes; a narrated text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'fill' || scene.id === 'done') {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: narrateFrame(step, run.input.num), step }))
  }
  const edge = EDGE[scene.id]
  if (edge) {
    if (!edge.example) return [{ title: scene.title, narration: edge.text }]
    const num = edgeExamples[edge.example]
    return [{ title: scene.title, narration: `${edge.text} For ${num}, the answer is ${solve(num)}.` }]
  }
  if (scene.id === 'expected-answer') {
    const num = run?.input?.num ?? DEFAULT_NUM
    const result = run?.result ?? solve(num)
    return [{ title: scene.title, narration: `For ${num}, the answer is ${result}. Every cut that satisfies the rules is counted once.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
