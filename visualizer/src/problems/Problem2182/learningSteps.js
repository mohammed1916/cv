// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  single: { s: 'zz', limit: 2 },
  limitOne: { s: 'zya', limit: 1 },
  exactLimit: { s: 'aabb', limit: 2 },
  noSeparator: { s: 'aaabb', limit: 2 },
  separator: { s: 'eeeca', limit: 2 },
  largeLimit: { s: 'ab', limit: 6 },
}

// Which authored example each edge-case scene explains.
export const EDGE_SCENES = {
  'edge-single-letter': 'single',
  'edge-limit-one': 'limitOne',
  'edge-exact-limit': 'exactLimit',
  'edge-no-separator': 'noSeparator',
  'edge-separator-gap': 'separator',
  'edge-large-limit': 'largeLimit',
  'edge-extreme-letters': 'limitOne',
}

// Implementation scenes draw from the trace phases they cover.
const SCENE_PHASES = {
  'count-letters': ['start'],
  'write-run': ['take'],
  'write-separator': ['separate'],
  'return-result': ['done'],
}

const WHY = {
  start: 'Counting first tells the greedy step how many copies of each letter are still available.',
  take: 'The largest remaining letter goes first, but it may appear at most limit times in a row.',
  separate: 'Copies of the largest letter remain, so one smaller letter must break the run before it resumes.',
  done: 'Once no letter can be placed, the string built so far is the answer.',
}

const TEXT = {
  'input-output': 'The input is a string s of lowercase letters and an integer limit. The output is the lexicographically largest string made from the letters of s in which no letter repeats more than limit times in a row. Every letter of s may be used at most as many times as it occurs.',
  'expected-answer': 'The answer is the string the greedy construction builds for the current input. It is always a rearrangement of a subset of the letters in s, so it never uses a letter more often than s does.',
  'rule-limit': 'The limit applies only to consecutive copies of the same letter. A run of the same letter may not exceed limit, but the same letter may appear again after a different letter.',
  'edge-empty-rejected': 'The string must contain at least one letter. The visualizer rejects an empty string before any step runs, so there is no letter to place.',
  'greedy-largest-first': 'Placing a larger letter earlier always makes the string lexicographically larger, so the largest available letter should start each block. Letters that cannot be placed next are simply deferred.',
  'run-budget': 'Each letter has a run budget of limit copies. When a run uses the whole budget, the next block must start with a different letter.',
  'separator-resets-run': 'A single smaller letter breaks a long run and lets the larger letter resume. Choosing the largest smaller letter keeps the string as large as possible.',
  'enumerate-arrangements': 'One approach tries every arrangement of the letters and keeps the largest valid one. It is correct for small inputs, but the number of arrangements grows factorially with the length of s.',
  'sort-then-repair': 'Sorting the letters in descending order and then fixing runs that are too long can work, but repairs may move letters in ways that are hard to justify. The greedy construction avoids this by deciding each position once.',
  'one-letter-at-a-time': 'Choosing one letter at a time, always the largest allowed one, decides each position from the left. A letter is allowed when it does not extend a run beyond limit.',
  'chosen-strategy': 'Count the letters once, then build from the largest letter down. Each block takes up to limit copies, and one smaller letter is inserted only when copies of the current letter remain.',
  'walkthrough': 'The full trace below follows the same counting, run and separator steps for the current input. Use it to check every write against the rule.',
}

// Edge-case narration states the answer computed from the authored example, so the text and the trace cannot drift.
function edgeNarration(id) {
  const example = edgeExamples[EDGE_SCENES[id]]
  const answer = buildTrace(example).result
  const text = {
    'edge-single-letter': `Only one letter is present, so the answer is that letter repeated up to the limit. With ${example.s} and limit ${example.limit}, the answer is ${answer}.`,
    'edge-limit-one': `With limit 1, no letter may repeat next to itself, so the letters are used in descending order. For ${example.s} with limit ${example.limit}, the answer is ${answer}.`,
    'edge-exact-limit': `When a run reaches exactly limit copies and nothing remains, no separator is needed. For ${example.s} with limit ${example.limit}, the answer is ${answer}.`,
    'edge-no-separator': `Sometimes copies of the largest letter remain, but no smaller letter exists to separate them, so the construction stops. For ${example.s} with limit ${example.limit}, the answer is ${answer}.`,
    'edge-separator-gap': `The separator is the largest smaller letter that still has copies, even if letters in between are absent. For ${example.s} with limit ${example.limit}, the answer is ${answer}.`,
    'edge-large-limit': `When limit is larger than every count, the limit never applies and the letters are written in descending order. For ${example.s} with limit ${example.limit}, the answer is ${answer}.`,
    'edge-extreme-letters': `The largest letter z and the smallest letter a are both handled by the same rule. For ${example.s} with limit ${example.limit}, the answer is ${answer}.`,
  }
  return text[id]
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = SCENE_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[step.phase] ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `This input does not reach the ${scene.title.toLowerCase()} step, so it does not run here.` }]
  }
  if (EDGE_SCENES[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  if (scene.id === 'edge-empty-rejected') return [{ title: scene.title, narration: TEXT['edge-empty-rejected'] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
