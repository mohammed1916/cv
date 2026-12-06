// Guided-story scenes for Problem 25. Each scene shows the frames of one phase from the same run,
// so the picture matches the pseudocode line being explained.

const PHASE_OF_SCENE = { init: 'init', find: 'find', setup: 'setup', reverse: 'reverse', splice: 'splice', done: 'done' }

const TITLES = {
  init: 'Dummy node',
  find: 'Find the k-th node',
  setup: 'Mark the group',
  reverse: 'Reverse one link at a time',
  splice: 'Splice the group in',
  done: 'Return the result',
}

// Narration is the frame's own reason, so the words always describe the drawn state.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title || TITLES[scene.id], narration: frame.why || frame.message, frame }))
}

const nodeName = (id, frame) => (id === 'dummy' ? 'dummy' : id ? String(frame.chain.find(node => node.id === id)?.val ?? id) : 'null')

function Chain({ frame, label }) {
  const pointers = { groupPrev: frame.groupPrev, kth: frame.kth, groupNext: frame.groupNext, first: frame.first, prev: frame.prev, curr: frame.curr }
  const names = id => Object.keys(pointers).filter(name => pointers[name] === id)
  const walk = new Set(frame.walk)
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 6, margin: '8px 0' }}>
    {frame.chain.map(node => {
      const tags = names(node.id)
      const hot = walk.has(node.id)
      return <span key={node.id} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 44, padding: '6px 8px',
        borderRadius: 6, border: `${tags.length ? 2 : 1}px solid ${tags.length ? '#0ea5e9' : 'var(--border)'}`,
        background: hot ? '#e0e7ff' : 'var(--surface)', color: hot ? '#0f172a' : 'var(--text)', fontFamily: 'monospace',
      }}>
        <small style={{ minHeight: 14, color: '#1e40af', fontWeight: 700 }}>{tags.join(' ')}</small>
        <strong>{node.id === 'dummy' ? 'dummy' : node.val}</strong>
      </span>
    })}
    <span style={{ padding: '6px 8px', color: 'var(--text)', fontFamily: 'monospace' }}>null</span>
  </div>
}

function Detached({ frame }) {
  if (!frame.detached.length) return null
  const tags = id => ['groupPrev', 'kth', 'groupNext', 'first', 'prev', 'curr'].filter(name => frame[name] === id)
  return <div aria-label="Held only by a pointer" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Held only by a pointer:</span>
    {frame.detached.map(node => <span key={node.id} style={{ padding: '6px 8px', border: '1px dashed #f59e0b', borderRadius: 6, background: '#fef3c7', color: '#0f172a', fontFamily: 'monospace' }}>
      <small>{tags(node.id).join(' ')}</small> <strong>{node.val}</strong>
    </span>)}
  </div>
}

function Verdict({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p><strong>{left.label}</strong> {left.value} {op} <strong>{right.label}</strong> {right.value}. {verdict}</p>
}

export default function LearningScenes({ scene, run, beat }) {
  const phase = PHASE_OF_SCENE[scene.id]
  const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
  const frame = frames[0] ?? null
  const current = (beat?.frame && frames.includes(beat.frame) ? beat.frame : frame)
  if (!current) return <p>No frame for this step yet.</p>
  const k = current.k
  return <figure aria-label={`${TITLES[scene.id] ?? scene.title} for k = ${k}`} style={{ margin: 0 }}>
    <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>k = {k} · complete groups reversed so far: {current.groups}</p>
    <Chain frame={current} label="Chain from dummy" />
    <Detached frame={current} />
    <Verdict frame={current} />
    {current.tmp && <p>tmp holds node {nodeName(current.tmp, current)}.</p>}
    {current.phase === 'reverse' && current.curr && <p>Pointer change: node {nodeName(current.curr, current)} now points to {current.prev ? nodeName(current.prev, current) : 'null'}.</p>}
    <figcaption>{current.why}</figcaption>
  </figure>
}
