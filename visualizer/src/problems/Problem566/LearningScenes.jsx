// Guided story scenes for Problem 566. Every beat points at one real trace frame from buildTrace,
// and the picture is the same matrix view the normal visualizer uses.
import ReshapeMatrixScene from './ReshapeMatrixScene'

// Narration is written from the frame's own fields: the sizes, the flat list, the source cell and the target index.
function describe(frame, run) {
  const { mat, r, c } = run.input
  const m = mat.length
  const n = mat[0].length
  const flatCount = frame.flat.length
  switch (frame.phase) {
    case 'init':
      return { title: 'Read the two shapes', narration: `The original matrix is ${m} by ${n} and the target is ${r} by ${c}. Only the number of cells decides whether a reshape is possible.` }
    case 'check':
      if (frame.compare && frame.compare.op === '=') {
        return { title: 'Cell counts match', narration: `${m} times ${n} gives ${m * n} cells, and ${r} times ${c} gives ${r * c}. Every original cell gets a new place, so we can continue.` }
      }
      return { title: 'Cell counts differ', narration: `${m} times ${n} gives ${m * n} cells, but ${r} times ${c} gives ${r * c}. Some cell would have no place, so the reshape is refused.` }
    case 'reject':
      return { title: 'Keep the original', narration: 'Because the counts differ, the function skips the copy and hands back the original matrix unchanged.' }
    case 'flatten':
      return { title: 'Start the flat list', narration: 'The flat list will hold the values in row-major order: left to right in each row, rows from top to bottom.' }
    case 'read':
      if (frame.activeLine === 6) {
        const [row, col] = frame.source
        return { title: 'Take the next cell', narration: `The next cell in row-major order is row ${row}, column ${col}. Its value is ${mat[row][col]}.` }
      }
      return { title: 'Append the value', narration: `The value is added at the end, so the flat list now has ${flatCount} of ${m * n} values.` }
    case 'alloc':
      return { title: 'Create the empty grid', narration: `The result is an empty ${r} by ${c} grid. Each of its rows will be filled from the flat list in turn.` }
    case 'fill': {
      const [i, j] = frame.cell
      return { title: `Fill cell (${i}, ${j})`, narration: `Cell (${i}, ${j}) sits at position ${i} times ${c} plus ${j}, which is flat index ${frame.flatIndex}. That value is ${frame.flat[frame.flatIndex]}.` }
    }
    case 'done':
      if (frame.result && frame.result.length === r && frame.result[0].length === c && frame.result.every(row => row.every(value => value !== null))) {
        return { title: 'Reshape complete', narration: `Every cell of the ${r} by ${c} grid is filled. The values keep their original row-major order.` }
      }
      return { title: 'Done', narration: 'The function returns the original matrix, since no reshape was possible.' }
    default:
      return { title: 'Step', narration: frame.message ?? '' }
  }
}

// One beat per trace frame, so the story can step through the same states as the visualizer.
export function getLearningSteps({ scene, run } = {}) {
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map(frame => ({ ...describe(frame, run), frame }))
}

export default function LearningScenes({ beat, run }) {
  if (!beat?.frame || !run) return <p>Enter valid input to see this scene.</p>
  return <>
    <ReshapeMatrixScene run={run} step={beat.frame} />
    <p>{beat.narration}</p>
  </>
}
