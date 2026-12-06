// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene id maps to the trace phases it covers, so the picture matches the pseudocode line being explained.

const SCENE_FILTERS = {
  start: frame => frame.phase === 'start',
  sum: frame => frame.phase === 'sum',
  initial: frame => frame.phase === 'initial',
  best: frame => frame.phase === 'compare' && frame.k === 0,
  rotate: frame => frame.phase === 'loop' || frame.phase === 'update',
  compare: frame => frame.phase === 'compare' && frame.k > 0,
  done: frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 56, textAlign: 'center', fontFamily: 'monospace', padding: '6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  moved: { border: '2px solid #ef4444' },
  front: { border: '2px solid var(--primary)' },
}

// Original array with each index, so the weights i × nums[i] are visible.
function OriginalRow({ values, movedIndex }) {
  return <div aria-label="Original array" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => <span key={index} style={{ ...CELL.base, ...(movedIndex === index ? CELL.moved : null) }}>
      <strong>{value}</strong>
      <small>index {index}</small>
    </span>)}
  </div>
}

// The rotated array for one k. Each cell shows its weight index × value; the front cell is the one that moved.
function RotatedRow({ values, moved }) {
  return <div aria-label="Rotated array" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => <span key={index} style={{ ...CELL.base, ...(index === 0 && moved !== null ? CELL.front : null) }}>
      <strong>{value}</strong>
      <small>{index} × {value} = {index * value}</small>
    </span>)}
  </div>
}

// The sum of i × nums[i] for F(0), term by term.
function Terms({ values }) {
  return <p aria-label="F(0) terms" style={{ fontFamily: 'monospace' }}>
    {values.map((value, index) => `${index}×${value}`).join(' + ')}
  </p>
}

export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_FILTERS[scene.id]) return []
  return run.frames
    .filter(SCENE_FILTERS[scene.id])
    .map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why}`, line: frame.activeLine, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>Enter valid input to begin.</p>
  const nums = run.input
  const frames = run.frames.filter(SCENE_FILTERS[id] ?? (() => false))
  if (!SCENE_FILTERS[id]) return null
  if (!frames.length) return <p>This step does not run for the current input.</p>

  if (id === 'start') return <>
    <p>The array has <output>{nums.length}</output> values, so the rotations run from k = 0 to k = {nums.length - 1}.</p>
    <OriginalRow values={nums} />
  </>

  if (id === 'sum') return <>
    <p>Total sum S = <output>{run.frames.find(f => f.phase === 'sum')?.total}</output>. It stays the same on every rotation.</p>
    <OriginalRow values={nums} />
  </>

  if (id === 'initial') return <>
    <p>F(0) multiplies each value by its index.</p>
    <Terms values={nums} />
    <p>F(0) = <output>{frames[0].f}</output></p>
  </>

  if (id === 'best') return <>
    <p>The best value starts at F(0) = <output>{frames[0].best}</output>.</p>
  </>

  if (id === 'rotate') return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <RotatedRow values={frame.rotated} moved={frame.moved} />
    {frame.phase === 'update' && <p aria-label="Update formula" style={{ fontFamily: 'monospace' }}>
      F({frame.k}) = {frame.prevF} + {frame.total} − {frame.n} × {frame.moved} = <output>{frame.f}</output>
    </p>}
  </li>)}</ol>

  if (id === 'compare') return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <p aria-label="Best comparison" style={{ fontFamily: 'monospace' }}>
      F({frame.k}) = <output>{frame.f}</output> versus best before = <output>{frame.compare?.right?.value ?? frame.best}</output>. Best now <output>{frame.best}</output>.
    </p>
  </li>)}</ol>

  if (id === 'done') return <>
    <p>{frames[0].message}</p>
    <RotatedRow values={frames[0].rotated} moved={null} />
  </>

  return null
}
