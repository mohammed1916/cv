// Pure data and narration for the guided story. No JSX here, so the node tests can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Requirement scenes: each one is a single edge case or rule, with its own fixed input and the answer it must give.
export const EDGE_CASES = {
  'one-letter': { input: 'k', answer: 1 },
  'two-different': { input: 'ab', answer: 1 },
  'two-equal': { input: 'cc', answer: 2 },
  'all-different': { input: 'abcdef', answer: 1 },
  'all-same': { input: 'qqqqqqq', answer: 7 },
  'max-length': { input: 'v'.repeat(200), answer: 200 },
  'tie-between-runs': { input: 'aabbcc', answer: 2 },
  'run-at-end': { input: 'xyzzzz', answer: 4 },
  'run-resets': { input: 'aaabaa', answer: 3 },
  'repeats-not-adjacent': { input: 'abab', answer: 1 },
}

// Text scenes: every narration is 2 to 4 full sentences written for this guide.
const TEXT = {
  'input-output': 'The input is one string of 1 to 200 lowercase letters. The output is the length of the longest run, where a run is a block of equal letters that sit next to each other. The answer is never below 1, because a single letter is already a run.',
  'what-is-run': 'A run is a maximal block of one letter, such as the oo in a word. Its length is the number of letters in that block. Two blocks of the same letter separated by a different letter are two separate runs.',
  'intuition-neighbour': 'Each letter only needs the letter just before it to decide the run. If they match, the current run grows by one, because the run is the block that ends here. If they differ, the old block is finished and this letter starts a new block of length 1.',
  'intuition-restart': 'Once a run is broken by a different letter, it can never grow again, since runs are contiguous. So the count restarts at 1 and the old count is dropped. Dropping it is safe, because its length was already compared with the best value before it was discarded.',
  'intuition-keep-best': 'The answer is the largest run anywhere in the string, not the last one seen. So the method keeps a single number, best, and raises it whenever the current run passes it. Storing every run is unnecessary, which is why the extra space is constant.',
  'brute-force': 'Brute force starts at every position and extends a run letter by letter while the letters match, recording the longest. A start can scan up to n letters, so the worst case is O(n^2) time with O(1) extra space. It is simple to state, but it re-reads letters that an earlier start already checked.',
  'run-list': 'This version first splits the string into runs, storing each run length in an array, and then takes the maximum. It runs in O(n) time but needs O(n) extra space for the list. It is correct and easy to read, yet the list is unnecessary because only the maximum matters.',
  'one-pass': 'The chosen method keeps only the current run length and the best length so far, then scans the string once. It runs in O(n) time with O(1) extra space. It does the same work as the run list without storing the list.',
  'chosen-one-pass': 'We choose the one-pass running count. It matches the run list in time while using constant space. The code is short: compare with the previous letter, grow or reset the run, then keep the larger value.',
}

// Implementation scenes map one-to-one to trace phases. Each explains its operation in one sentence;
// the frame message from the trace follows it, so the beat shows what this run actually did.
export const PHASE_SCENES = {
  'start-first-run': { phase: 'start', explain: 'The first letter starts a run, and the best run starts at the same length.' },
  'compare-neighbours': { phase: 'compare', explain: 'Each later letter is compared with the letter just before it.' },
  'extend-run': { phase: 'extend', explain: 'When the letters match, the current run grows by one.' },
  'restart-run': { phase: 'restart', explain: 'When they differ, the current run resets and starts at this letter.' },
  'record-best': { phase: 'record', explain: 'After each letter, the best value becomes the larger of itself and the current run.' },
  'return-result': { phase: 'done', explain: 'The loop has covered every letter, so the best value is the answer.' },
}

export const SCENE_ORDER = {
  problem: ['input-output', 'what-is-run'],
  requirements: Object.keys(EDGE_CASES).map(id => `edge-${id}`),
  intuition: ['intuition-neighbour', 'intuition-restart', 'intuition-keep-best'],
  alternatives: ['brute-force', 'run-list', 'one-pass'],
  selection: ['chosen-one-pass'],
  implementation: Object.keys(PHASE_SCENES),
}

// Split a string into its runs: { letter, start, end, length }, where end is inclusive.
export function runsOf(text) {
  const runs = []
  for (let i = 0; i < text.length; i++) {
    const last = runs.at(-1)
    if (last && last.letter === text[i] && last.end === i - 1) {
      last.end = i
      last.length += 1
    } else {
      runs.push({ letter: text[i], start: i, end: i, length: 1 })
    }
  }
  return runs
}

const sentence = text => text.trim()

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id.startsWith('edge-')) {
    const key = id.slice('edge-'.length)
    const edge = EDGE_CASES[key]
    if (!edge) return []
    const answer = buildTrace(parseInput(edge.input)).result
    const text = {
      'one-letter': `The shortest allowed input has one letter, such as 'k'. There is no neighbour to compare, so the only run has length 1. The answer is ${answer}.`,
      'two-different': `Two letters that differ form two runs of length 1. 'ab' gives ${answer}, so the code must not return 2 just because there are two characters.`,
      'two-equal': `Two equal letters form one run of length 2. 'cc' gives ${answer}, so the comparison with the previous letter must count the first letter too.`,
      'all-different': `When every letter differs from its neighbour, every run has length 1. 'abcdef' gives ${answer}, which is the trivial answer for any string of distinct neighbours.`,
      'all-same': `When every letter is the same, the whole string is one run. 'qqqqqqq' gives ${answer}, which equals the string length.`,
      'max-length': `The longest allowed input has 200 letters. Here 200 equal letters form one run, so the answer is ${answer}. This checks that the running count can reach its largest value without a special case.`,
      'tie-between-runs': `Two runs can have the same length. 'aabbcc' has three runs of length 2, so the answer is ${answer} whichever run is found first. The best value keeps the larger length and is not changed by an equal one.`,
      'run-at-end': `The longest run can finish at the last letter, so a loop that only records runs when they break would miss it. 'xyzzzz' ends in four z's and gives ${answer}. The record step runs on every letter, including the last one.`,
      'run-resets': `After a run breaks, its count must restart at one rather than continue from the old run. 'aaabaa' has a run of 3 and a later run of 2, so it gives ${answer}. The later run of 2 must not add to the earlier 3.`,
      'repeats-not-adjacent': `A letter can appear many times without ever forming a run. 'abab' has four letters, but each one sits between different letters, so it gives ${answer}.`,
    }[key]
    return [{ title: scene.title, narration: text, example: edge.input, answer }]
  }
  if (id in TEXT) return [{ title: scene.title, narration: TEXT[id] }]
  if (id in PHASE_SCENES) {
    const { phase, explain } = PHASE_SCENES[id]
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: `${explain} This step does not run for the current input.` }]
    return frames.map(step => ({ title: scene.title, narration: `${sentence(explain)} ${sentence(step.message)}`, step }))
  }
  return []
}
