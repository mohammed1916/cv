// Guided-story scenes for Problem 661. Every beat points at a real frame from buildTrace in algorithm.js.

const HIGHLIGHT = 'color-mix(in srgb, var(--accent, #0891b2) 35%, var(--surface2))'
const WINDOW = 'color-mix(in srgb, var(--success) 25%, var(--surface2))'

// Picks the frames worth showing: the blank start, the first corner, the first full 3x3 interior cell,
// the last cell visited, and the finished grid. Each one is an existing trace frame, not a new computation.
function pickFrames(run) {
  const frames = run?.frames ?? []
  const cellFrames = frames.filter(f => f.phase === 'cell')
  if (!cellFrames.length) return []
  const firstInterior = cellFrames.find(f => f.cells.length === 9)
  const picks = [
    { frame: frames[0], title: 'Start with a blank output', narration: 'The smoothed grid begins as zeros. Nothing has been averaged yet, so every cell waits for its turn.' },
    { frame: cellFrames[0], title: 'Corner cell first', narration: 'The top-left cell only has four neighbours inside the image, because there is no row or column above or to its left.' },
  ]
  if (firstInterior) {
    picks.push({ frame: firstInterior, title: 'An interior cell has nine', narration: 'Once a cell has a full ring of neighbours around it, all nine positions of the 3 by 3 window are inside the image and get summed.' })
  }
  picks.push({ frame: cellFrames[cellFrames.length - 1], title: 'Last cell visited', narration: 'The bottom-right cell is the final one. Like the corner, it averages only the positions that actually exist.' })
  picks.push({ frame: frames[frames.length - 1], title: 'Smoothed image', narration: 'Every cell now holds the floor of its own neighbourhood average. The original grid was read the whole time, so no average was affected by an earlier update.' })
  return picks
}

// Beats for the guided story. The frame field is the trace frame itself, so the picture and the walkthrough agree.
export function getLearningSteps({ scene, run } = {}) {
  void scene
  return pickFrames(run).map(({ frame, title, narration }) => ({ title, narration, frame }))
}

function Grid({ label, matrix, active, cells = [], highlightFor }) {
  return <div style={{ display: 'inline-block', marginRight: 16, verticalAlign: 'top' }}>
    <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
    <table role="img" aria-label={label} style={{ borderCollapse: 'collapse' }}>
      <tbody>
        {matrix.map((row, r) => <tr key={r}>
          {row.map((value, c) => {
            const isActive = active && active.row === r && active.col === c
            const inWindow = cells.some(p => p.row === r && p.col === c)
            return <td key={c} style={{ width: 40, height: 36, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', background: isActive ? HIGHLIGHT : inWindow ? WINDOW : 'var(--surface)', color: 'var(--text)', fontWeight: isActive ? 700 : 400 }}>
              {highlightFor ? highlightFor(r, c, value) : value}
            </td>
          })}
        </tr>)}
      </tbody>
    </table>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  void scene
  const frame = beat?.frame
  if (!run || !frame) return <p role="status">Enter valid input to see this scene.</p>
  const active = frame.row === null || frame.row === undefined ? null : { row: frame.row, col: frame.col }
  return <>
    <Grid label="Input image" matrix={run.input} active={active} cells={frame.cells} />
    <Grid label="Smoothed output" matrix={frame.out} active={active} />
    <p role="status">{beat.narration}</p>
    {active && <p>Neighbours used: <strong>{frame.cells.length}</strong>. Shaded cells in the input are the ones averaged.</p>}
  </>
}
