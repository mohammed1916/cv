// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
// Frames carry matrix, dp snapshots, the current cell (i, j), the three neighbours read on 'extend', and bestAt.

const CELL = {
  base: { width: 30, height: 30, textAlign: 'center', fontFamily: 'monospace', fontSize: 12, borderRadius: 4, border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)', color: 'var(--text)' },
  one: { background: 'var(--surface-muted, #dbeafe)' },
  dp: { fontWeight: 700, color: 'var(--primary)' },
  neighbour: { background: 'var(--accent, #fde68a)', fontWeight: 700 },
  current: { outline: '2px solid var(--primary)', outlineOffset: 1, fontWeight: 700 },
  best: { boxShadow: 'inset 0 0 0 2px #16a34a' },
}

const cellStyle = (...parts) => Object.assign({}, CELL.base, ...parts.map(part => CELL[part]))

// Cells covered by the best square found so far (its bottom-right corner is bestAt).
function inBest(bestAt, r, c) {
  return Boolean(bestAt) && r > bestAt.i - bestAt.side && r <= bestAt.i && c > bestAt.j - bestAt.side && c <= bestAt.j
}

function Grid({ label, matrix, frame }) {
  return <table aria-label={label} style={{ borderSpacing: 2, borderCollapse: 'separate', margin: '6px 0' }}>
    <tbody>
      {matrix.map((row, r) => <tr key={r}>{row.map((cell, c) => {
        const current = frame.i === r && frame.j === c
        const neighbour = frame.phase === 'extend' && ((r === frame.i - 1 && c === frame.j) || (r === frame.i && c === frame.j - 1) || (r === frame.i - 1 && c === frame.j - 1))
        const parts = [cell === '1' ? 'one' : null, neighbour ? 'neighbour' : null, current ? 'current' : null, inBest(frame.bestAt, r, c) ? 'best' : null].filter(Boolean)
        return <td key={c} style={cellStyle(...parts)}>{cell}</td>
      })}</tr>)}
    </tbody>
  </table>
}

function DpTable({ frame }) {
  if (!frame.dp) return <p><em>The dp table is not built yet.</em></p>
  return <table aria-label="dp table" style={{ borderSpacing: 2, borderCollapse: 'separate', margin: '6px 0' }}>
    <tbody>
      {frame.dp.map((row, r) => <tr key={r}>{row.map((value, c) => {
        const current = frame.i === r && frame.j === c
        return <td key={c} style={cellStyle(value > 0 ? 'dp' : null, current ? 'current' : null)}>{value}</td>
      })}</tr>)}
    </tbody>
  </table>
}

function Summary({ frame }) {
  return <p role="status" style={{ fontWeight: 700 }}>
    Best side {frame.best}, area {frame.best * frame.best}
    {frame.result !== undefined ? ` · returned ${frame.result}` : ''}
  </p>
}

// The side of the best square as a comparison: side here against the best before this cell.
function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. {compare.verdict}
  </p>
}

// One scene per phase. The scene id matches a phase id, so the picture follows the code line that runs.
const SCENE_PHASE = {
  start: 'start',
  init: 'init',
  scan: 'scan',
  skip: 'skip',
  edge: 'edge',
  extend: 'extend',
  best: 'best',
  done: 'done',
}

function framesFor(run, phase) {
  return (run?.frames ?? []).filter(frame => frame.phase === phase)
}

function FrameBlock({ run, frame }) {
  return <section>
    <p>{frame.why}</p>
    {run.input.length > 0 && <Grid label="Binary matrix" matrix={run.input} frame={frame} />}
    <DpTable frame={frame} />
    <Compare compare={frame.compare} />
    <Summary frame={frame} />
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = SCENE_PHASE[scene.id] ?? scene.id
  return framesFor(run, phase).map(frame => ({
    title: scene.title,
    narration: `${frame.why} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  const phase = SCENE_PHASE[scene.id] ?? scene.id
  const frames = framesFor(run, phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div>
    {frames.map((frame, index) => <FrameBlock key={index} run={run} frame={frame} />)}
  </div>
}
