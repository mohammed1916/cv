// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs for scenes that need a case the current input may not reach.
const SAMPLE_WITH_PATTERN = '2, 5, 1, 4, 3'
const SAMPLE_NO_PATTERN = '9, 7, 8, 6'

const SCENE_TEXT = {
  'input-output': 'The input is an array of integers. The output is true when three positions i < j < k hold values with nums[i] < nums[k] < nums[j], and false otherwise. Reading left to right, the three values are the "1", the "3" and the "2" of the pattern.',
  'chosen-strategy': 'The stack keeps the "3" candidates and checks only the value on top. The scan makes one pass from the right, so the time is O(n) and each value is pushed and popped at most once.',
}

// Scene id -> the trace phase whose frames the scene draws.
const SCENE_PHASE = {
  'start-empty-stack': 'init',
  'scan-from-right': 'scan',
  'pop-candidates': 'pop',
  'push-candidate': 'push',
  'pattern-found': 'found',
  'no-pattern': 'done',
}

const ROLE = {
  one: { label: '1', background: '#86efac' },
  two: { label: '2', background: '#fde68a' },
  three: { label: '3', background: '#bfdbfe' },
  now: { label: 'now', background: '#fef3c7' },
}

// Picks the frames for a scene from the run. Pattern and no-pattern scenes fall back to an own sample when the run never reaches them.
function sourceFor(id, run) {
  const phase = SCENE_PHASE[id]
  const own = run.frames.filter(frame => frame.phase === phase)
  if (own.length || (id !== 'pattern-found' && id !== 'no-pattern')) return { source: run, frames: own, sampled: false }
  const sample = buildTrace(parseInput(id === 'pattern-found' ? SAMPLE_WITH_PATTERN : SAMPLE_NO_PATTERN))
  return { source: sample, frames: sample.frames.filter(frame => frame.phase === phase), sampled: true }
}

// Index of the value removed by a pop frame: present in the stack just before it, gone after it.
function poppedIndex(source, frame) {
  const k = source.frames.indexOf(frame)
  const before = source.frames[k - 1]
  return before.stackIdx.find(index => !frame.stackIdx.includes(index))
}

// Works out which array positions play the "1", "2" and "3" roles for a frame.
function rolesFor(frame, source) {
  const k = source.frames.indexOf(frame)
  if (frame.phase === 'found') {
    let pop = null
    for (let i = k - 1; i >= 0; i--) if (source.frames[i].phase === 'pop') { pop = source.frames[i]; break }
    if (!pop) return { one: frame.pointer }
    return { one: frame.pointer, three: pop.pointer, two: poppedIndex(source, pop) }
  }
  if (frame.phase === 'pop') return { three: frame.pointer, two: poppedIndex(source, frame) }
  return { now: frame.pointer }
}

// Bars for the array. Roles colour the bars, and bars on the stack get a border.
function ValueBars({ nums, roles = {}, stackIdx = [] }) {
  const min = Math.min(0, ...nums)
  const max = Math.max(1, ...nums)
  const span = Math.max(max - min, 1)
  const roleAt = {}
  for (const [name, index] of Object.entries(roles)) if (index !== undefined) roleAt[index] = name
  return <div aria-label="Array values" style={{ display: 'flex', gap: 6, alignItems: 'flex-end', minHeight: 130, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const role = ROLE[roleAt[index]]
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 28 }}>
        <span style={{ fontSize: 11, fontWeight: 700, minHeight: 14 }}>{role ? role.label : ''}</span>
        <div style={{
          width: 24, height: 12 + ((value - min) / span) * 96, borderRadius: '4px 4px 0 0',
          border: stackIdx.includes(index) ? '2px solid var(--primary)' : '1px solid var(--border)',
          background: role ? role.background : 'var(--surface)', color: '#0f172a',
        }} />
        <span style={{ fontSize: 12, fontWeight: 700 }}>{value}</span>
        <span style={{ fontSize: 10, opacity: 0.7 }}>{index}</span>
      </div>
    })}
  </div>
}

// The candidate stack drawn top first, with the value of third beside it.
function StackAndThird({ frame }) {
  const top = [...frame.stack].reverse()
  return <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
    <div aria-label="Candidate stack">
      <small>Stack (top first): </small>
      {top.length === 0 ? <small>empty</small> : top.map((value, index) => <span key={index} style={{ fontFamily: 'monospace', fontWeight: index === 0 ? 700 : 400, marginRight: 6, border: '1px solid var(--border)', borderRadius: 4, padding: '2px 6px' }}>{value}</span>)}
    </div>
    <div aria-label="third">
      <small>third (the "2"): </small>
      <output style={{ fontFamily: 'monospace', fontWeight: 700 }}>{frame.third === -Infinity ? '-∞' : frame.third}</output>
    </div>
  </div>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (SCENE_TEXT[scene.id]) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  if (!SCENE_PHASE[scene.id]) return []
  const { source, frames, sampled } = sourceFor(scene.id, run)
  const prefix = sampled ? 'Using a sample input with the same rule: ' : ''
  return frames.map(frame => ({ title: scene.title, narration: prefix + frame.why, frame, source }))
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (SCENE_TEXT[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <ValueBars nums={run.input} />
    {id === 'chosen-strategy' && <p>Result: <output>{String(run.result)}</output></p>}
  </>

  if (!SCENE_PHASE[id]) return <p>{scene.title}</p>

  const picked = sourceFor(id, run)
  const source = beat?.source ?? picked.source
  const frame = beat?.frame ?? picked.frames[0]
  if (!frame) return <p>This step does not run for the current input.</p>

  const roles = rolesFor(frame, source)
  return <div>
    <ValueBars nums={frame.nums} roles={roles} stackIdx={frame.stackIdx} />
    <StackAndThird frame={frame} />
    {frame.compare && <p><small>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}: {frame.compare.verdict}</small></p>}
    <p><small>{frame.message}</small></p>
  </div>
}
