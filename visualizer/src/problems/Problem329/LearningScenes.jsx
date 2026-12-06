// Guided-story scenes for Problem 329. Every picture is drawn from a real trace frame, so the grid
// matches the pseudocode line named in the narration. Reuses LongestIncreasingPathScene for the grids.
import LongestIncreasingPathScene from './LongestIncreasingPathScene'
import { buildTrace, parseInput } from './algorithm'

// Own sample grid for scenes that a user's input may never reach (for example, no neighbour step).
const SAMPLE_INPUT = '[[1,2],[4,3]]'
const sampleRun = input => buildTrace(parseInput(input))

const isFresh = frame => frame.phase === 'enter' && frame.memo[frame.active[0]][frame.active[1]] === 0
const isReuse = frame => frame.phase === 'enter' && frame.memo[frame.active[0]][frame.active[1]] !== 0
const isCompareOp = op => frame => frame.phase === 'neighbor' && frame.compare?.op === op

// Each scene: id, title, narration, the frame predicate it draws, and whether it steps through every match.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output', text: 'The input is a rectangular grid of integers. The output is the length of the longest path that moves up, down, left or right, where every step goes to a strictly larger value.', test: frame => frame.phase === 'done', perFrame: false },
  { id: 'req-strictly-larger', title: 'Only strictly larger steps', text: 'A path may step from one cell to a neighbour only when the neighbour holds a bigger number. Equal numbers do not count, so a flat region never extends a path.', test: isCompareOp('>'), perFrame: false },
  { id: 'req-skip-not-larger', title: 'Skipped neighbours', text: 'A neighbour that is equal or smaller is skipped. The path cannot enter it, so it does not change the current cell length.', test: isCompareOp('<='), perFrame: false },
  { id: 'impl-start', title: 'Empty memo', text: 'Start with an unknown memo grid and a global best of 0. Nothing has been measured yet.', test: frame => frame.phase === 'init', perFrame: false },
  { id: 'impl-enter', title: 'Enter a fresh cell', text: 'When a cell has no memo value, start its length at 1 and look at its neighbours.', test: isFresh, perFrame: true },
  { id: 'impl-reuse', title: 'Reuse memo', text: 'When the cell already has a memo value, return it at once instead of exploring again.', test: isReuse, perFrame: true },
  { id: 'impl-neighbor', title: 'Check a neighbour', text: 'For each of the four directions, decide whether the neighbour is inside the grid and strictly larger than the current cell.', test: frame => frame.phase === 'neighbor', perFrame: true },
  { id: 'impl-extend', title: 'Extend the length', text: 'Through a larger neighbour the path reaches 1 plus that neighbour answer, so the length keeps the larger of the two values.', test: frame => frame.phase === 'extend', perFrame: true },
  { id: 'impl-store', title: 'Store the answer', text: 'After all four directions, save the cell length in memo and remove the cell from the recursion stack.', test: frame => frame.phase === 'store', perFrame: true },
  { id: 'impl-scan', title: 'Scan every start', text: 'A longest path can start at any cell, so each cell answer is compared with the global best.', test: frame => frame.phase === 'scan', perFrame: true },
  { id: 'impl-done', title: 'Global best', text: 'Every cell has been scanned, so the global best is the longest increasing path.', test: frame => frame.phase === 'done', perFrame: false },
  { id: 'edge-single-cell', title: 'One cell', text: 'With a single cell there is no neighbour, so the answer is 1.', input: '[[5]]', test: frame => frame.phase === 'done', perFrame: false },
  { id: 'edge-plateau', title: 'Equal values', text: 'In a grid of equal values no step is strictly larger, so every cell stays at length 1 and the answer is 1.', input: '[[7,7],[7,7]]', test: frame => frame.phase === 'done', perFrame: false },
]

const sceneById = id => LEARNING_SCENES.find(scene => scene.id === id)

// The run for a scene: the user's run, or a fixed sample when the user's run never reaches the scene's frame.
function sourceFor(definition, run) {
  if (definition.input) return sampleRun(definition.input)
  if (run?.frames?.some(definition.test)) return run
  return sampleRun(SAMPLE_INPUT)
}

export function getLearningSteps({ scene, run }) {
  const definition = sceneById(scene?.id)
  if (!definition) return []
  const source = sourceFor(definition, run)
  const matches = source.frames.filter(definition.test)
  const frames = definition.perFrame ? matches : matches.slice(0, 1)
  if (!frames.length) return [{ title: definition.title, narration: definition.text, frame: null, run: source }]
  return frames.map(frame => ({ title: definition.title, narration: `${definition.text} ${frame.message}`, frame, run: source }))
}

export default function LearningScenes({ scene, run, step }) {
  const definition = sceneById(scene?.id)
  if (!definition) return null
  const source = step?.run ?? sourceFor(definition, run)
  const frame = step?.frame ?? source.frames.find(definition.test)

  return <div className="oled-learning">
    <p>{definition.text}</p>
    {frame
      ? <>
        <LongestIncreasingPathScene run={source} step={frame} />
        {frame.compare && <p aria-label="Comparison">
          {frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}: <b>{frame.compare.left.value}</b> {frame.compare.op} <b>{frame.compare.right.value}</b>. {frame.compare.verdict}
        </p>}
        <p><small>{frame.why}</small></p>
      </>
      : <p>This step does not run for the current input.</p>}
  </div>
}
