// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (not taken from any problem statement). At most six; scenes reuse them.
export const edgeExamples = {
  single: { candies: [5], k: 1 },
  shareWhole: { candies: [2, 2, 3], k: 3 },
  oneFlavour: { candies: [7, 7, 7], k: 2 },
  distinct: { candies: [1, 2, 3, 4], k: 2 },
  repeatBothSides: { candies: [4, 4, 5, 4, 4], k: 2 },
  smallestBlock: { candies: [3, 1, 1, 2, 3], k: 1 },
}

// The answer for an example, produced by the same trace the visualizer runs.
export function answerFor(example) {
  return buildTrace(example).result
}

export function summarize(example) {
  return { candies: example.candies, k: example.k, answer: answerFor(example) }
}

const answerSentence = example => {
  const { candies, k, answer } = summarize(example)
  return `With candies [${candies.join(', ')}] and k = ${k}, the best block leaves ${answer} flavour${answer === 1 ? '' : 's'}.`
}

// Trace phase each implementation scene draws from. The trace emits start, window, slide and done frames.
const IMPLEMENTATION_PHASE = {
  'count-flavours': 'start',
  'give-first-window': 'window',
  'slide-window': 'slide',
  'return-result': 'done',
}

const IMPLEMENTATION_TEXT = {
  'count-flavours': 'Every candy in the full row is counted once before any block is given away. The map keeps one count per flavour.',
  'give-first-window': 'The first block of k candies is given away, so those candies leave the count. The remaining count of distinct flavours is recorded.',
  'slide-window': 'The block moves one place right. The candy that was given away on the left returns, and the new candy on the right leaves.',
  'return-result': 'After every block has been tried, the best remaining count is the answer. The trace ends with that value.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with candies, an array of flavour numbers, and k, the length of the block Alice gives away. The output is one number: the most flavours that can remain.',
  'expected-answer': 'The answer is the largest number of distinct flavours left after giving away one block of exactly k consecutive candies. The visualizer computes it from the same trace shown in the later scenes.',
  'window-slides': 'Moving the block one place right changes only two candies: one returns to Alice and one is given away. Everything else in the row stays the same.',
  'restore-left': 'The candy that was given away on the left comes back into the kept row. Its flavour count goes up by one, so that flavour may become available again.',
  'positive-count': 'A flavour counts toward the answer when at least one of its candies is kept. The answer is the number of flavours with a positive count.',
  'brute-force-blocks': 'One approach tries every block, recounts the kept flavours from scratch, and keeps the best result. It is correct, but each block repeats work already done for its neighbour.',
  'prefix-suffix-sets': 'Another approach records the flavours before the block and after the block in two sets, then merges them for each block. It avoids rescanning the row but still builds many sets.',
  'sliding-counts': 'Sliding one block with counts keeps a running tally of every flavour. Each slide does constant work, so the whole row is handled in one pass.',
  'chosen-strategy': 'The chosen method slides one block across the row with a count per flavour. Each candy enters and leaves the count once, so the work grows linearly with the row.',
}

const REQUIREMENT_TEXT = {
  'window-counts-rule': 'Every flavour keeps a count of its candies outside the given block. A flavour is still available when its count is above zero, and the answer counts those flavours.',
}

const EDGE = {
  'edge-single-candy': example => `A row with one candy has only one possible block, and that block takes the whole row. ${answerSentence(example)} Nothing is left to count.`,
  'edge-share-whole-row': example => `When k equals the row length, Alice gives away every candy. ${answerSentence(example)} No flavour survives.`,
  'edge-one-flavour-survives': example => `When one flavour fills the row, any proper block still leaves some of it behind. ${answerSentence(example)} The single flavour counts once.`,
  'edge-all-distinct': example => `When every candy has a different flavour, each block removes some flavours. ${answerSentence(example)} The count is the number of candies left outside the block.`,
  'edge-repeat-both-sides': example => `A flavour can repeat on both sides of the block. The block removes some of its copies, but copies on the other side still count. ${answerSentence(example)}`,
  'edge-smallest-block': example => `With k = 1, a single candy leaves each time. Removing one candy only lowers a count when that flavour had exactly one copy. ${answerSentence(example)}`,
  'edge-k-too-large': () => 'A block longer than the row cannot be given away. The input check rejects k when it is larger than the number of candies, so no trace is built.',
  'edge-empty-row': () => 'An empty row has no candies to give, so the input check rejects it before any step runs. The problem needs at least one candy.',
}

const EDGE_EXAMPLE = {
  'edge-single-candy': edgeExamples.single,
  'edge-share-whole-row': edgeExamples.shareWhole,
  'edge-one-flavour-survives': edgeExamples.oneFlavour,
  'edge-all-distinct': edgeExamples.distinct,
  'edge-repeat-both-sides': edgeExamples.repeatBothSides,
  'edge-smallest-block': edgeExamples.smallestBlock,
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} This input has no step in this phase, so the scene only describes it.` }]
  }
  if (EDGE[scene.id]) {
    const example = EDGE_EXAMPLE[scene.id]
    const narration = example ? EDGE[scene.id](example) : EDGE[scene.id]()
    return [{ title: scene.title, narration, ...(example ? { example } : {}) }]
  }
  if (scene.id === 'window-counts-rule') {
    return [{ title: scene.title, narration: `${REQUIREMENT_TEXT[scene.id]} ${answerSentence(edgeExamples.smallestBlock)}`, example: edgeExamples.smallestBlock }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
