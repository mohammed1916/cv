// Scenes for the guided story of the lock search. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace } from './algorithm'

// The eight single-wheel turns of a state, in the same order the trace tries them.
function neighboursOf(state) {
  const out = []
  if (!/^[0-9]{4}$/.test(state ?? '')) return out
  for (let i = 0; i < 4; i++) for (const d of [1, -1]) {
    out.push({ wheel: i, dir: d, value: state.slice(0, i) + ((+state[i] + d + 10) % 10) + state.slice(i + 1) })
  }
  return out
}

// Which frames each scene follows, one beat per matching frame.
const SCENE_FILTERS = {
  start: frame => frame.phase === 'start',
  setup: frame => frame.phase === 'start',
  pop: frame => frame.phase === 'pop',
  dequeue: frame => frame.phase === 'pop',
  compare: frame => frame.phase === 'pop',
  expand: frame => frame.phase === 'expand',
  neighbours: frame => frame.phase === 'expand',
  'dead-ends': frame => frame.phase === 'expand' && frame.blocked.length > 0,
  blocked: frame => frame.phase === 'expand' && frame.blocked.length > 0,
  'already-seen': frame => frame.phase === 'expand' && frame.fresh.length + frame.blocked.length < 8,
  levels: frame => frame.phase === 'pop',
  'intuition-levels': frame => frame.phase === 'pop',
  done: frame => frame.phase === 'done',
  complete: frame => frame.phase === 'done',
}

// Small invented inputs for the edge scenes. They are authored here, not taken from any statement.
const EDGE_INPUTS = {
  'edge-start-dead': { deadends: ['0000'], target: '0420' },
  'edge-walled': { deadends: ['3341', '3343', '3332', '3352', '3242', '3442', '2342', '4342'], target: '3342' },
  'edge-wrap': { deadends: [], target: '0009' },
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of forbidden four-digit combinations and one goal combination. The output is the smallest number of single-wheel clicks that turns 0000 into the goal without ever resting on a forbidden combination, or -1 if no such route exists.',
  'expected-answer': 'Think of every combination as a point and every click as an edge of length one. The answer is the length of the shortest route from 0000 to the goal that avoids the forbidden points.',
  start: 'The forbidden combinations go into a set so each check is instant. If 0000 itself is forbidden the search ends before it starts; otherwise 0000 enters the queue with zero clicks and is marked as seen.',
  setup: 'The forbidden combinations go into a set so each check is instant. If 0000 itself is forbidden the search ends before it starts; otherwise 0000 enters the queue with zero clicks and is marked as seen.',
  pop: 'The oldest waiting combination leaves the front of the queue and is compared with the goal. Because everything enters in order of click count, the first time the goal leaves the queue it was reached by a shortest route.',
  dequeue: 'The oldest waiting combination leaves the front of the queue and is compared with the goal. Because everything enters in order of click count, the first time the goal leaves the queue it was reached by a shortest route.',
  compare: 'Each removed combination is compared with the goal. A mismatch means it must be expanded; a match ends the search with its click count.',
  expand: 'From the current combination, each of the four wheels can click up or down, giving eight neighbours (9 wraps to 0 and back). Forbidden neighbours are skipped, neighbours already seen are skipped, and the rest join the back of the queue one click further away.',
  neighbours: 'From the current combination, each of the four wheels can click up or down, giving eight neighbours (9 wraps to 0 and back). Forbidden neighbours are skipped, neighbours already seen are skipped, and the rest join the back of the queue one click further away.',
  'dead-ends': 'Here at least one neighbour is forbidden. It is never queued, so the search behaves as if that point were removed from the map.',
  blocked: 'Here at least one neighbour is forbidden. It is never queued, so the search behaves as if that point were removed from the map.',
  'already-seen': 'Some neighbours here were already discovered by an earlier, closer combination. Queuing them again could only give a longer or equal route, so they are skipped.',
  levels: 'The click count of removed combinations never goes down. All combinations at distance k leave the queue before any at distance k + 1, which is why the first sighting of the goal is the shortest.',
  'intuition-levels': 'The click count of removed combinations never goes down. All combinations at distance k leave the queue before any at distance k + 1, which is why the first sighting of the goal is the shortest.',
  done: 'The search ends either when the goal leaves the queue, giving its click count, or when the queue runs dry, meaning the forbidden set walls the goal off and the answer is -1.',
  complete: 'The search ends either when the goal leaves the queue, giving its click count, or when the queue runs dry, meaning the forbidden set walls the goal off and the answer is -1.',
  'edge-start-dead': 'If 0000 is forbidden, no click can ever be made, so the answer is -1 right away.',
  'edge-walled': 'Here all eight neighbours of the goal are forbidden. The search explores every other reachable combination, never touches the goal, and returns -1 when the queue empties.',
  'edge-wrap': 'Wheels wrap around: one click down from 0 gives 9. So 0009 is only one click away, not nine.',
}

const cell = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 46,
  padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace',
}

// The four wheels of the current combination, with the goal underneath for comparison.
function LockWheels({ state, target, label = 'Current combination' }) {
  const digits = (state || '----').split('')
  return <div aria-label={label} style={{ display: 'flex', gap: 6, alignItems: 'center', margin: '8px 0' }}>
    <small style={{ minWidth: 70 }}>{label}</small>
    {digits.map((digit, i) => {
      const same = target && target[i] === digit
      return <span key={i} style={{
        ...cell, minWidth: 34, fontSize: '1.4em', fontWeight: 700,
        background: same ? 'var(--primary)' : 'var(--surface)',
        color: same ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{digit}</span>
    })}
    {target && <small style={{ marginLeft: 8 }}>goal {target}</small>}
  </div>
}

// The eight neighbours of the expanded state, coloured by what the code did with each.
function NeighbourGrid({ frame }) {
  const fresh = new Set(frame.fresh)
  const blocked = new Set(frame.blocked)
  const items = neighboursOf(frame.node)
  if (!items.length) return null
  const styleFor = value => fresh.has(value)
    ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
    : blocked.has(value)
      ? { background: 'var(--danger, #b91c1c)', color: '#fff', textDecoration: 'line-through' }
      : { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 }
  const tag = value => fresh.has(value) ? 'queued' : blocked.has(value) ? 'dead end' : 'seen'
  return <table aria-label="Eight neighbours" style={{ borderCollapse: 'separate', borderSpacing: 4, margin: '8px 0' }}>
    <thead><tr><th /><th>wheel 1</th><th>wheel 2</th><th>wheel 3</th><th>wheel 4</th></tr></thead>
    <tbody>
      {[1, -1].map(dir => <tr key={dir}>
        <th style={{ fontWeight: 400 }}>{dir === 1 ? 'up +1' : 'down -1'}</th>
        {items.filter(n => n.dir === dir).map(n => <td key={n.value}>
          <span style={{ ...cell, flexDirection: 'column', ...styleFor(n.value) }}>
            <span>{n.value}</span>
            <small style={{ fontSize: '0.65em' }}>{tag(n.value)}</small>
          </span>
        </td>)}
      </tr>)}
    </tbody>
  </table>
}

// The front of the queue, as captured by the trace.
function QueueStrip({ frame }) {
  const preview = frame.queuePreview ?? []
  if (!frame.queueSize) return <p><em>The queue is empty.</em></p>
  return <div aria-label="Queue from front" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    <small>Front</small>
    {preview.map((state, i) => <span key={`${state}-${i}`} style={{ ...cell, background: 'var(--surface)' }}>{state}</span>)}
    {frame.queueSize > preview.length && <small>... {frame.queueSize - preview.length} more</small>}
    <small>(waiting: {frame.queueSize})</small>
  </div>
}

function Counters({ frame }) {
  const cards = [['steps', frame.steps], ['queue', frame.queueSize], ['seen', frame.seen]]
  return <dl aria-label="Variables" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {cards.map(([name, value]) => <div key={name} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', minWidth: 70 }}>
      <dt style={{ fontSize: '0.75em' }}>{name}</dt>
      <dd style={{ margin: 0, fontFamily: 'monospace', fontWeight: 700 }}>{value}</dd>
    </div>)}
  </dl>
}

function PathStrip({ path }) {
  if (!path?.length) return null
  return <p aria-label="Shortest route" style={{ fontFamily: 'monospace' }}>
    Route: {path.join(' -> ')} ({path.length - 1} click{path.length === 2 ? '' : 's'})
  </p>
}

function CompareBox({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: <output>{compare.verdict}</output>
  </p>
}

// One frame drawn in full: wheels, what happened to the neighbours, the queue and the counters.
function FrameScene({ frame, target, text }) {
  return <>
    {text && <p>{text}</p>}
    <LockWheels state={frame.node} target={target} />
    <CompareBox compare={frame.compare} />
    {frame.phase === 'expand' && <NeighbourGrid frame={frame} />}
    {frame.phase !== 'done' && frame.phase !== 'start' && <QueueStrip frame={frame} />}
    <Counters frame={frame} />
    <PathStrip path={frame.path} />
    <p><small>{frame.message}</small></p>
  </>
}

const beatOf = (scene, id, frame) => ({
  title: scene.title,
  narration: `${SCENE_TEXT[id] ?? ''} ${frame.why ?? frame.message ?? ''}`.trim(),
  frame,
})

// Builds the beats for one scene. Each beat points at one real frame of the run.
export function getLearningSteps({ scene, run }) {
  const id = String(scene?.id ?? '')
  if (id in EDGE_INPUTS) {
    const sample = buildTrace(EDGE_INPUTS[id])
    // Short runs are shown in full; long ones (the walled-off case) keep just the setup and the ending.
    const frames = sample.frames.length <= 24 ? sample.frames : sample.frames.filter(f => f.phase === 'start' || f.phase === 'done')
    return frames.map(frame => beatOf(scene, id, frame))
  }
  if (!run?.frames?.length) return []
  const filter = SCENE_FILTERS[id]
  if (filter) return run.frames.filter(filter).map(frame => beatOf(scene, id, frame))
  if (SCENE_TEXT[id]) return [{ title: scene.title, narration: SCENE_TEXT[id], frame: run.frames.at(-1) }]
  return run.frames.map(frame => beatOf(scene, id, frame))
}

export default function LearningScenes({ scene, run, beat }) {
  const id = String(scene?.id ?? '')
  const text = SCENE_TEXT[id]

  if (id in EDGE_INPUTS) {
    const input = EDGE_INPUTS[id]
    const sample = buildTrace(input)
    const frame = beat?.frame ?? sample.frames.at(-1)
    return <>
      <p>{text}</p>
      <p><small>Forbidden: {input.deadends.length ? input.deadends.join(', ') : 'none'}; answer {sample.result}.</small></p>
      <FrameScene frame={frame} target={input.target} />
    </>
  }

  if (!run?.frames?.length) return <p>{text ?? scene?.title ?? 'Press Play to begin.'}</p>
  const target = run.input?.target

  if (id === 'input-output' || id === 'expected-answer') {
    const last = run.frames.at(-1)
    return <>
      <p>{text}</p>
      <p><small>Forbidden: {run.input.deadends.length ? run.input.deadends.join(', ') : 'none'}</small></p>
      <LockWheels state="0000" target={target} label="Start" />
      <p>Answer for this input: <strong>{run.result}</strong></p>
      <PathStrip path={last.path} />
    </>
  }

  const filter = SCENE_FILTERS[id]
  const frame = beat?.frame ?? (filter ? run.frames.find(filter) : run.frames.at(-1))
  if (!frame) return <><p>{text}</p><p><em>This step does not happen for the current input.</em></p></>
  return <FrameScene frame={frame} target={target} text={text} />
}
