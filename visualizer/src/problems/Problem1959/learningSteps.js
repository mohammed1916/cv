// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs for the requirement scenes. None is taken from a problem statement.
export const edgeExamples = {
  single: { nums: [7], k: 0 },
  noResize: { nums: [4, 9, 6], k: 0 },
  oneResize: { nums: [4, 9, 6], k: 1 },
  everyPair: { nums: [3, 8, 2, 5], k: 3 },
  constant: { nums: [5, 5, 5, 5], k: 0 },
  increasing: { nums: [2, 4, 6, 8], k: 0 },
}

// One requirement scene per edge case. Each beat ends with the answer for its example, computed by the solver.
const EDGE = [
  { id: 'edge-single-time', title: 'Edge case: one time', example: 'single',
    text: ['With a single time there is only one block, so its size is exactly that demand.', 'Nothing is wasted and no resize is needed.'] },
  { id: 'edge-no-resize', title: 'Edge case: no resize', example: 'noResize',
    text: ['With k = 0 there is one block, so every time shares one size.', 'That size must be the largest demand, so the smaller demands are padded up to it.'] },
  { id: 'edge-one-resize', title: 'Edge case: one resize helps', example: 'oneResize',
    text: ['One resize lets the size change once, so the first time can keep a smaller block of its own.', 'The last block then covers only the larger demands, and its padding is the only waste left.'] },
  { id: 'edge-resize-every-time', title: 'Edge case: a resize between every pair', example: 'everyPair',
    text: ['With k = 3 on four times, each time may sit in a block of its own.', 'Each block then matches its demand exactly, so no space is wasted.'] },
  { id: 'edge-constant', title: 'Edge case: constant demand', example: 'constant',
    text: ['All demands are equal, so one size fits every time exactly.', 'No resize is needed, and the waste is zero.'] },
  { id: 'edge-increasing', title: 'Edge case: increasing demand', example: 'increasing',
    text: ['In an increasing run the last value is the largest, so one block pads every earlier time up to it.', 'Only a cut inside the run can reduce that padding, and with k = 0 no cut is allowed.'] },
  { id: 'edge-spike', title: 'Edge case: a spike sets its block size', example: 'noResize',
    text: ['A single large value sets the size of its whole block, so its neighbours pay for it.', 'The table decides where a cut next to the spike is worth its resize.'] },
  { id: 'edge-max-k', title: 'Edge case: largest k', example: 'everyPair',
    text: ['The largest legal k is n - 1, which allows a block boundary between every pair of times.', 'A larger k would add nothing, because there are no more boundaries to place.'] },
]

const EDGE_BY_ID = Object.fromEntries(EDGE.map(item => [item.id, item]))

// Text beats for the problem, intuition, alternatives and selection scenes.
const TEXT = {
  'input-output': 'The input is a list of demands and a limit k on resizes. The output is the smallest total unused space that a valid sequence of sizes can reach. Both are shown for the current input.',
  'expected-answer': 'The answer is one number: the minimum total waste over all choices of at most k resizes. Each time contributes its size minus its demand, and the sum of those is the waste.',
  'block-capacity': 'Resizing splits the times into consecutive blocks, and each block has one size. That size must cover the largest demand in its block, so it is the block maximum. The waste of a block is that maximum times its length, minus the sum of its demands.',
  'cut-points': 'Choosing where to resize is the same as choosing where to cut the list into blocks. At most k resizes give at most k + 1 blocks. Each extra cut can lower the waste, but the number of cuts is limited.',
  'reuse-prefixes': 'The best split of the first i times into b blocks does not depend on what comes later. So a table can store that best value for every pair (b, i). Each cell extends a smaller cell by one last block.',
  'try-every-size': 'One direct idea sets the size of each time separately and tries every size. That is correct but grows exponentially with the number of times. It is useful only as a check on tiny inputs.',
  'try-every-cut-set': 'Another idea tries every way to place at most k cuts, then scores each choice by summing block wastes. This is also correct, but the number of cut sets grows quickly with the length.',
  'dp-over-blocks': 'The table reuses the structure: each cell asks for the cheapest last block that starts at some earlier time. The work is about k times n squared, which is small for the sizes this visual accepts.',
  'chosen-strategy': 'Use the block table. Each cell is one block count and one prefix length, and it tries every start of its last block. The answer is the smallest final cell over all block counts up to k + 1.',
}

const TEXT_TITLES = {
  'input-output': 'Input and output', 'expected-answer': 'Expected answer',
  'block-capacity': 'Each block needs its maximum', 'cut-points': 'Resizes are cuts', 'reuse-prefixes': 'Reuse smaller answers',
  'try-every-size': 'Try every size', 'try-every-cut-set': 'Try every cut set', 'dp-over-blocks': 'Fill a block table',
  'chosen-strategy': 'Chosen strategy',
}

function fillNarration(step) {
  const cell = `Row ${step.blocks} and column ${step.end} hold the least waste for the first ${step.end} time(s) split into ${step.blocks} block(s).`
  const last = step.bestStart >= 0
    ? `The best last block starts at time ${step.bestStart}, so it is sized to its largest demand.`
    : 'No split of this shape exists yet, so the cell stays unreachable.'
  return `${cell} ${last} The cell reads earlier cells, which must already be final.`
}

// One beat per trace frame for the implementation scenes; a text or requirement beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'fill' || scene.id === 'done') {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({
        title: scene.title,
        narration: scene.id === 'fill'
          ? fillNarration(step)
          : `All rows are filled, so the answer is the smallest final cell over block counts 1 to k + 1. The minimum total waste is ${step.result}.`,
        step,
      }))
  }
  const edge = EDGE_BY_ID[scene.id]
  if (edge) {
    const { nums, k } = edgeExamples[edge.example]
    const { result } = buildTrace({ nums, k })
    return [{ title: edge.title, narration: `${edge.text.join(' ')} Example: nums ${JSON.stringify(nums)} with k = ${k} gives a minimum waste of ${result}.` }]
  }
  return [{ title: TEXT_TITLES[scene.id] ?? scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export { EDGE }
