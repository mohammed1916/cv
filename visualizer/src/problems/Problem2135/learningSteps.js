// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. None of them is copied from a problem statement.
export const edgeExamples = {
  single: { startWords: ['q'], targetWords: ['qz'] },
  sameLength: { startWords: ['ba'], targetWords: ['ab'] },
  countedOnce: { startWords: ['ab', 'ac'], targetWords: ['abc'] },
  rearranged: { startWords: ['dca'], targetWords: ['abcd'] },
  mixed: { startWords: ['ab', 'cd'], targetWords: ['abc', 'cdb', 'ab', 'xyz'] },
  fullAlphabet: { startWords: ['abcdefghijklmnopqrstuvwxy'], targetWords: ['abcdefghijklmnopqrstuvwxyz'] },
}

// Which example each edge-case scene demonstrates.
const EDGE_EXAMPLE = {
  'edge-single-letter': 'single',
  'edge-same-length': 'sameLength',
  'edge-no-shared-letter': 'mixed',
  'edge-counted-once': 'countedOnce',
  'edge-letter-order': 'rearranged',
  'edge-mixed-batch': 'mixed',
  'edge-duplicate-starts': 'countedOnce',
  'edge-full-alphabet': 'fullAlphabet',
}

const EDGE = {
  'edge-single-letter': 'A start word of one letter can gain one new letter. Removing that letter from the target leaves the start word, so the target is obtained. The example shows one such target.',
  'edge-same-length': 'When the target has the same length as the start word, nothing was added. Removing any letter leaves a shorter word, so no match is possible. The target is not counted.',
  'edge-no-shared-letter': 'A target can share no letters with any start word. Every removal leaves a set that no start word matches, so that target is rejected. Other targets in the same list are still checked on their own.',
  'edge-counted-once': 'A target may be obtainable from more than one start word. It still adds only one to the count. The first start word that matches is enough.',
  'edge-letter-order': 'The rule allows rearranging the start word, so letter order never matters. Only the set of letters is compared. Here the target is counted even though its letters are not in the start word order.',
  'edge-mixed-batch': 'A single call can mix obtainable and rejected targets. Each target is checked separately, and the count only includes the obtained ones. The example has two obtained targets and two rejected ones.',
  'edge-duplicate-starts': 'Two start words can both be one letter short of the same target. The target still counts once, because the count is of targets. Duplicates among the start words do not add to the count.',
  'edge-full-alphabet': 'A target can use all 26 letters, and its mask then uses every bit. Removing the one extra letter leaves a 25-letter start word. This is the longest case the bitmask can represent.',
}

const TEXT = {
  'input-output': 'The input is two lists of words: start words and target words. Each word has distinct lowercase letters. The output is the number of target words that can be obtained from a start word.',
  'expected-answer': 'The answer is a count, not a list. A target is counted when some start word can become it by adding one letter and rearranging the result. Each target is counted at most once.',
  'word-rule': 'Adding a letter and rearranging means the target has exactly one more letter than the start word. The order of letters is free, so only the set of letters matters. A target is obtained when removing one of its letters leaves exactly a start word’s letter set.',
  'letter-set': 'Because no letter repeats inside a word, a word can be stored as the set of its letters. A set of letters can be written as a bitmask with one bit per letter. Two words with the same letters have the same mask, whatever their order.',
  'try-one-removal': 'To test a target, remove each of its letters in turn. If the remaining letters form a start word’s set, the target was made by adding the removed letter. There are only as many removals as the target has letters.',
  'one-lookup': 'Store the start word masks in a set. Each removal then needs one lookup in that set, not a scan over all start words. Clearing one bit from the target mask is a single operation.',
  'pairwise-compare': 'Compare every target with every start word. For each pair, check whether the target has one extra letter and the rest matches. This is correct, but it repeats the same comparison for every pair.',
  'sorted-string-keys': 'Sort the letters of each start word and store the sorted strings in a set. For each target, build each shorter sorted string and look it up. This works, but building and sorting strings costs more than setting bits.',
  'mask-set-lookup': 'Use one bitmask per word and a set of start masks. Each target tries one bit cleared for each of its letters, then looks up the result. The work is one lookup per target letter, with no sorting.',
  'chosen-strategy': 'The chosen method stores start words as bitmasks in a set, then tests each target with one removal and one lookup per letter. It is simple to trace and avoids repeated comparisons. The rest of the story follows this method.',
  encode: 'Each start word is turned into a letter mask and stored in a set. This set is the only lookup table the check needs. Equal letter sets become one entry.',
  try: 'For the current target, one letter is removed and the remaining mask is looked up. If it is a start word mask, the target can be obtained. Otherwise the next letter is tried.',
  match: 'A removal left a start word mask, so this target is obtained. It is counted once, and the search for this target stops.',
  done: 'Every target has been checked, so the count is final. The answer is the number of targets that matched a start word after one letter was removed.',
}

const FRAME_KINDS = {
  encode: ['encode'],
  try: ['try'],
  match: ['match'],
  done: ['done'],
}

// The letter whose removal from the target leaves a start word's letter set, or null when there is none.
export function matchingRemoval(startWords, target) {
  const starts = new Set(startWords.map(word => [...word].sort().join('')))
  for (const ch of target) {
    const rest = [...target.replace(ch, '')].sort().join('')
    if (starts.has(rest)) return ch
  }
  return null
}

// One row per target for the given input, taken from the trace's final frame.
export function targetRows(input) {
  const run = buildTrace(input)
  return run.frames[run.frames.length - 1].rows
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (run) {
      const steps = run.frames.filter(frame => kinds.includes(frame.kind) || kinds.includes(frame.phase))
      if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    }
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export { EDGE_EXAMPLE }
