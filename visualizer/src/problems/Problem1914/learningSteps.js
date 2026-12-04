// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

const WIDE = [[2, 8, 6, 4], [1, 9, 3, 5]]
const copy = grid => grid.map(row => [...row])

// Six authored inputs for the edge-case scenes. None is copied from a problem statement.
export const edgeExamples = {
  smallRing: { grid: [[7, 3], [9, 5]], k: 1 },
  wideZero: { grid: copy(WIDE), k: 0 },
  wideFullTurn: { grid: copy(WIDE), k: 8 },
  wideLarge: { grid: copy(WIDE), k: 10 },
  nested: { grid: [[3, 14, 9, 6], [12, 1, 16, 8], [4, 11, 5, 15], [10, 2, 13, 7]], k: 1 },
  equal: { grid: [[5, 5], [5, 5]], k: 3 },
}

// Each requirement edge scene names the example it teaches. The odd-size scene uses a rejected input instead.
const EDGE_SCENE_EXAMPLE = {
  'edge-smallest-ring': 'smallRing',
  'edge-zero-shift': 'wideZero',
  'edge-full-turn': 'wideFullTurn',
  'edge-large-k': 'wideLarge',
  'edge-non-square': 'wideLarge',
  'edge-nested-rings': 'nested',
  'edge-equal-values': 'equal',
}

const show = grid => JSON.stringify(grid)

export function edgeRun(key) {
  return buildTrace(copy2(edgeExamples[key]))
}

function copy2({ grid, k }) {
  return { grid: copy(grid), k }
}

const ODD_INPUT = '{"grid":[[1,2,3],[4,5,6],[7,8,9]],"k":1}'

function oddSizeMessage() {
  try { parseInput(ODD_INPUT) } catch (error) { return error.message }
  return 'the parser accepted the input'
}

const TEXT = {
  'input-output': 'The input is a JSON object with a grid and an integer k. In this visualizer the grid has an even number of rows and columns, each from 2 to 6. The output is the grid after every ring has rotated counterclockwise by k places.',
  'expected-output': 'Each ring is a cycle of cells around the border of one layer. Every value moves k places counterclockwise along its own ring. The answer is the grid that results after this has been done for every layer.',
  'intuition-rings': 'Peel the grid like an onion: the outer border is one ring, and the border inside it is another. Rings do not share cells, so each ring can be rotated on its own. Work on one ring at a time.',
  'intuition-modulo': 'A ring of length L returns to its starting arrangement after L single steps. So a shift of k behaves exactly like a shift of k modulo L. This is why a very large k is cheap to handle.',
  'intuition-read-first': 'Rotating a ring overwrites its cells, so take a snapshot of its values first. Then write each snapshot value to its destination cell. Reading before writing keeps every value from being lost.',
  'alt-one-step-at-a-time': 'Rotate the whole grid by one step, and repeat that k times. Each pass is easy to picture and is correct. With a large k the repeated passes become far too slow.',
  'alt-fresh-grid': 'Create an empty grid and compute each cell destination with a formula from its position. This avoids overwriting, but the corner cases of the formula are easy to get wrong. It still needs one pass over the cells for each ring.',
  'alt-peel-modulo': 'Peel out each ring, reduce k modulo its length, and shift its values once. This takes one pass over every cell, no matter how large k is. This is the method the visualizer uses.',
  'chosen-strategy': 'Peel the rings, reduce k modulo each ring length, then shift each ring once from a snapshot. The work is one pass over the cells, and the modulo keeps a large k cheap.',
}

// One beat per layer frame or the done frame; each beat takes its text from the trace frame it shows.
function implementationBeats(scene, run) {
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (scene.id === 'layer') return frames.map(step => {
    const n = step.cells.length
    return {
      title: `Layer ${step.layer}`,
      narration: `Read the ${n} cells of ring ${step.layer} in ring order. Shift them by ${step.shift}, which is k = ${run.input.k} reduced modulo ${n}. ${step.message}`,
      step,
    }
  })
  return frames.map(step => ({
    title: scene.title,
    narration: `Every layer has been rotated in place. The grid now holds the answer after ${run.input.k} rotations. ${step.message}`,
    step,
  }))
}

// Edge-case beats are built from their own authored example, so each one yields a beat with no run needed.
function edgeBeat(scene) {
  if (scene.id === 'edge-odd-size-rejected') return {
    title: scene.title,
    narration: `A grid with an odd number of rows cannot be split into whole rings with matching sides. The parser rejects the input before any step runs. The message is: ${oddSizeMessage()}.`,
  }
  const key = EDGE_SCENE_EXAMPLE[scene.id]
  const { result } = edgeRun(key)
  const text = {
    'edge-smallest-ring': `A 2 by 2 grid has one ring of 4 cells and no inner layer. With k = 1, each value moves one step counterclockwise around that ring. The result is ${show(result)}.`,
    'edge-zero-shift': `With k = 0 no value moves, so the grid comes back unchanged. Zero modulo the ring length is still zero. The result is ${show(result)}.`,
    'edge-full-turn': `The outer ring of this 2 by 4 grid has 8 cells. A shift of 8 carries every value all the way around to where it started. The result is ${show(result)}, the same as the input.`,
    'edge-large-k': `The k value 10 is larger than the ring length of 8. Only the remainder matters, so 10 modulo 8 is 2, the real shift. The result is ${show(result)}, which matches a shift of 2.`,
    'edge-non-square': `This grid has 2 rows and 4 columns, so it is not square. Its only ring is the whole border of 8 cells, and there is no inner layer. The result ${show(result)} comes from rotating just that border.`,
    'edge-nested-rings': `A 4 by 4 grid has two layers: an outer ring of 12 cells and an inner ring of 4 cells. Each ring is rotated by k on its own. The result is ${show(result)}, and the inner block changed too.`,
    'edge-equal-values': `Every value in this grid is 5, so a rotation changes nothing visible. The shift of 3 still runs, but the grid looks the same. The result is ${show(result)}.`,
  }[scene.id]
  return { title: scene.title, narration: text }
}

export function getLearningSteps({ scene, run }) {
  if (scene.id === 'layer' || scene.id === 'done') return implementationBeats(scene, run)
  if (scene.id === 'edge-odd-size-rejected' || EDGE_SCENE_EXAMPLE[scene.id]) return [edgeBeat(scene)]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
