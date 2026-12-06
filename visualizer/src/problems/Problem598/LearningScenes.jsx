// Guided scenes for Range Addition II. Every beat points at one frame of the trace built by algorithm.js.
// Each operation covers the top-left corner, so the corner that survives all of them is the answer.

const LIT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const DIM = 'var(--surface)'
const PREVIEW = 12

function ordinal(n) {
  return `${n}`
}

// Builds one beat per trace frame: the start, every operation in order, and the final count.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run || !Array.isArray(run.frames)) return []
  const { m, n } = run.input ?? {}
  const frames = run.frames
  const beats = []
  for (const frame of frames) {
    if (frame.phase === 'start') {
      beats.push({
        title: scene.title ?? 'Full matrix',
        narration: `Every one of the ${m} by ${n} cells starts at zero, so the whole grid is tied for the maximum. The operations will only shrink the corner that keeps the largest value.`,
        frame,
      })
    } else if (frame.phase === 'apply') {
      const [a, b] = frame.opValue
      const number = ordinal(frame.op + 1)
      beats.push({
        title: `Operation ${number}`,
        narration: frame.changed
          ? `Operation ${number} adds to rows 1 to ${a} and columns 1 to ${b}. Only the cells inside both limits keep pace with every earlier operation, so the corner narrows to ${frame.rows} by ${frame.cols}.`
          : `Operation ${number} reaches rows 1 to ${a} and columns 1 to ${b}, which already contain the corner. The corner stays ${frame.rows} by ${frame.cols}.`,
        frame,
      })
    } else if (frame.phase === 'done') {
      beats.push({
        title: 'Count the maximum',
        narration: frame.rows * frame.cols === 0
          ? 'The corner is empty, so no cell holds the maximum.'
          : `Only the ${frame.rows} by ${frame.cols} corner received every increment. Its ${frame.result} cells all share the largest value.`,
        frame,
      })
    }
  }
  return beats
}

// A small picture of the top-left corner of the grid. Very large grids are previewed, and the note says so.
function CornerGrid({ m, n, rows, cols }) {
  const showRows = Math.min(m, PREVIEW)
  const showCols = Math.min(n, PREVIEW)
  const truncated = m > PREVIEW || n > PREVIEW
  return <>
    <div role="img" aria-label={`Top-left ${rows} by ${cols} corner of a ${m} by ${n} grid`}
      style={{ display: 'grid', gridTemplateColumns: `repeat(${showCols}, 22px)`, gap: 2, width: 'max-content' }}>
      {Array.from({ length: showRows * showCols }, (_, i) => {
        const r = Math.floor(i / showCols), c = i % showCols
        const inside = r < rows && c < cols
        return <div key={i} style={{ width: 22, height: 22, boxSizing: 'border-box', border: '1px solid var(--border)', background: inside ? LIT : DIM }} />
      })}
    </div>
    {truncated && <p><small>Preview shows the first {showRows} rows and {showCols} columns of the {m} by {n} grid.</small></p>}
  </>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run || !run.input) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames?.at(-1)
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const { m, n } = run.input
  return <>
    <CornerGrid m={m} n={n} rows={frame.rows} cols={frame.cols} />
    <p>Corner: <strong>{frame.rows} by {frame.cols}</strong></p>
    {frame.phase === 'done' && <p role="status">Cells with the maximum value: <strong>{frame.result ?? frame.rows * frame.cols}</strong></p>}
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
