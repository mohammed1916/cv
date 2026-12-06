// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const TILE = { minWidth: 34, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }
const TILE_STATE = {
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  compare: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  point: { background: 'var(--surface2)', color: 'var(--text)', fontWeight: 700, borderColor: '#16a34a' },
}

// Scene order for the story. Each id maps to one visual below.
const SCENE_IDS = ['input-output', 'start', 'compare', 'rise', 'fall', 'flat', 'done', 'chosen-strategy']

const SCENE_TEXT = {
  'input-output': 'The input is a list of integers. The output is the length of the longest subsequence whose consecutive differences are non-zero and alternate in sign. A list of one value returns 1.',
  start: 'Before any pair is compared, a single value already forms a wiggle of length 1. So both counters start at 1, one for a wiggle ending in a rise and one for a wiggle ending in a fall.',
  'chosen-strategy': 'The solution keeps two counters and reads the list once. Each neighbour pair either extends one counter or leaves both unchanged. The answer is the larger counter, which takes O(n) time and O(1) space.',
}

const FRAME_TEXT = {
  scan: 'The loop looks at one neighbour pair and decides the direction of that step.',
  rise: 'A rise extends a wiggle that ended in a fall, so the rise-ending counter is updated.',
  fall: 'A fall extends a wiggle that ended in a rise, so the fall-ending counter is updated.',
  flat: 'Equal neighbours have no direction, so this pair cannot extend a wiggle and both counters stay put.',
}

// Only the frames for one kind of decision are shown in that scene.
const SCENE_FILTERS = {
  compare: frame => frame.phase === 'scan',
  rise: frame => frame.phase === 'rise',
  fall: frame => frame.phase === 'fall',
  flat: frame => frame.phase === 'flat',
  start: frame => frame.phase === 'init',
  done: frame => frame.phase === 'done',
}

const sceneTitle = id => ({
  'input-output': 'Input and output', start: 'Start', compare: 'Compare a pair', rise: 'Rise extends a fall', fall: 'Fall extends a rise', flat: 'Equal neighbours', done: 'Return the longer wiggle', 'chosen-strategy': 'Chosen strategy',
})[id] ?? id

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const filter = SCENE_FILTERS[id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title ?? sceneTitle(id),
      narration: `${FRAME_TEXT[frame.phase] ?? SCENE_TEXT[id]} ${frame.message} ${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title ?? sceneTitle(id), narration: text }] : []
}

// Draws the input list. The compared pair is highlighted, and wiggle points are numbered in order.
function ValueStrip({ run, frame }) {
  const nums = run.input
  if (nums.length > 40) return <p><em>{nums.length} values; the tiles are hidden above 40 values.</em></p>
  const order = new Map((frame?.selected ?? []).map((index, position) => [index, position + 1]))
  return <div aria-label="Input list" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const pair = frame && frame.index !== null && (index === frame.index || index === frame.index - 1)
      const state = pair ? 'compare' : order.has(index) ? 'point' : 'kept'
      return <span key={index} style={{ ...TILE, ...TILE_STATE[state] }}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <span>{value}</span>
        {order.has(index) && <small style={{ fontSize: '0.7em' }}>#{order.get(index)}</small>}
      </span>
    })}
  </div>
}

function Counters({ frame }) {
  if (!frame) return null
  return <div aria-label="Counters" style={{ display: 'flex', gap: 8, margin: '8px 0' }}>
    <span style={{ ...TILE, ...TILE_STATE.kept }}>up (ends in a rise) <b>{frame.up}</b></span>
    <span style={{ ...TILE, ...TILE_STATE.kept }}>down (ends in a fall) <b>{frame.down}</b></span>
  </div>
}

function FrameVisual({ run, frame }) {
  return <>
    <ValueStrip run={run} frame={frame} />
    <Counters frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value} against {frame.compare.right.label} = {frame.compare.right.value}: {frame.compare.verdict}</p>}
    <p>{frame.message}</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const filter = SCENE_FILTERS[id]

  if (filter) {
    const frames = run.frames.filter(filter)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <FrameVisual run={run} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'chosen-strategy') {
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ValueStrip run={run} frame={null} />
      {id === 'chosen-strategy' && <Counters frame={run.frames[run.frames.length - 1]} />}
      <p>Result for the current input: <output>{run.result}</output></p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? sceneTitle(id)}</p>
}

export { SCENE_IDS }
