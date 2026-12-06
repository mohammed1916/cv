// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids (for the story wiring): ni-overview, ni-start, ni-duplicate, ni-add, ni-merge, ni-record, ni-done.

const SCENE_IDS = ['ni-overview', 'ni-start', 'ni-duplicate', 'ni-add', 'ni-merge', 'ni-record', 'ni-done']

// Each implementation scene shows the trace frames for one decision in the pseudocode.
const IMPLEMENTATION_FILTERS = {
  'ni-start': frame => frame.phase === 'init',
  'ni-duplicate': frame => frame.phase === 'duplicate',
  'ni-add': frame => frame.phase === 'add',
  'ni-merge': frame => frame.phase === 'merge',
  'ni-record': frame => frame.phase === 'record',
  'ni-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'ni-start': 'Start with an empty grid of water and a count of 0. Every cell is its own union-find root, so no two cells share an island yet.',
  'ni-duplicate': 'The operation names a cell that is already land. Nothing new appears, so the loop records the same count again and skips the merge checks.',
  'ni-add': 'The cell was water, so it becomes land and starts as its own island. The count goes up by one before any neighbour is checked.',
  'ni-merge': 'Each land neighbour is compared by its island root. Two different roots mean two islands touch, so they join and the count drops by one. The same root means nothing changes.',
  'ni-record': 'After all four neighbours are checked, the current count is appended to the answer list at this operation\'s position.',
  'ni-done': 'Every operation has been processed, so the answer list holds one count per operation.',
}

const CELL = {
  base: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: 52, minHeight: 46, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12 },
  water: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
  land: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700 },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  neighbor: { outline: '2px solid var(--primary)', outlineOffset: 1 },
}

// Find the root of a cell in a parent snapshot without changing it (the snapshot is shared with the trace).
const rootOf = (parent, x) => {
  let y = x
  while (parent[y] !== y) y = parent[y]
  return y
}

// Cells are numbered row * n + col, so a root id converts back to a coordinate label.
const coordinate = (id, n) => `${Math.floor(id / n)},${id % n}`

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'ni-overview') {
    return [{ title: scene.title, narration: 'The grid starts as water. Each operation turns one cell into land, and the answer is the number of separate islands after each operation. Islands touch only through their four sides.' }]
  }
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (!filter) return []
  const frames = run.frames.filter(filter)
  return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why || frame.message}`, frame }))
}

// Shows the grid for one frame. Land cells show the root cell of their island, so a merge is visible as two labels becoming one.
function Grid({ run, frame }) {
  const { m, n } = run.input
  const landSet = new Set(frame.land)
  const cells = Array.from({ length: m * n }, (_, id) => id)
  return <div aria-label="Grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, minmax(52px, 1fr))`, gap: 4, margin: '8px 0' }}>
    {cells.map(id => {
      const row = Math.floor(id / n)
      const col = id % n
      const land = landSet.has(id)
      const active = frame.active && frame.active[0] === row && frame.active[1] === col
      const neighbor = frame.neighbor && frame.neighbor[0] === row && frame.neighbor[1] === col
      const style = { ...CELL.base, ...(active ? CELL.active : land ? CELL.land : CELL.water), ...(neighbor ? CELL.neighbor : {}) }
      return <span key={id} style={style} aria-label={`(${row}, ${col}) ${land ? 'land' : 'water'}`}>
        <span>{row},{col}</span>
        <small style={{ fontSize: '0.8em' }}>{land ? `island ${coordinate(rootOf(frame.parent, id), n)}` : 'water'}</small>
      </span>
    })}
  </div>
}

function Answers({ answer }) {
  if (!answer.length) return <p><em>no answers yet</em></p>
  return <p>Answer so far: <output>[{answer.join(', ')}]</output></p>
}

// Works for every scene: the frame is the beat's frame, or the last frame of the run for the overview.
export default function LearningScene({ scene, beat, run }) {
  if (!run) return null
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  const { n } = run.input
  const compare = frame.compare
  return <section aria-label={`Scene: ${scene.title}`}>
    <p>Islands now: <output>{frame.count}</output>{frame.operation !== null && frame.operation !== undefined ? <> (after operation {frame.operation + 1})</> : null}</p>
    <Grid run={run} frame={frame} />
    {compare && <table aria-label="Island comparison" style={{ margin: '8px 0', fontFamily: 'monospace', fontSize: 12 }}>
      <tbody>
        <tr><th scope="row">{compare.left.label}</th><td>island {coordinate(compare.left.value, n)}</td></tr>
        <tr><th scope="row">{compare.right.label}</th><td>island {coordinate(compare.right.value, n)}</td></tr>
        <tr><th scope="row">Comparison</th><td>{compare.op} : {compare.verdict}</td></tr>
      </tbody>
    </table>}
    <Answers answer={frame.answer} />
    <p><small>Each label is the root cell of the island. Cells that share a label are one island.</small></p>
  </section>
}

export { SCENE_IDS }
