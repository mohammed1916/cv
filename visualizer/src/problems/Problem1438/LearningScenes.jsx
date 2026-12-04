// Scenes for the guided story. Each picture is drawn from a trace frame or from a fixed edge-case input.
import { buildTrace, parseInput } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const chip = { minWidth: 38, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }

function Values({ nums, from = -1, to = -1 }) {
  return <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {nums.map((value, i) => <span key={i} style={{ ...chip, borderColor: i >= from && i <= to ? 'var(--primary)' : 'var(--border)', borderWidth: i >= from && i <= to ? 2 : 1 }}>{value}<br /><small>[{i}]</small></span>)}
  </div>
}

function Queue({ label, indices, nums }) {
  return <div style={{ color: 'var(--text)', marginBottom: 6 }}>
    <small>{label}</small>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {indices.length ? indices.map(i => <span key={i} style={chip}>{nums[i]}<br /><small>[{i}]</small></span>) : <em>empty</em>}
    </div>
  </div>
}

// Edge scenes use their fixed input, so the answer and the highlighted window come from the same trace.
function EdgeScene({ beat }) {
  if (beat.text) {
    let message
    try { parseInput(beat.text); message = 'The parser accepted this input.' } catch (error) { message = error.message }
    return <><p>Input: <code>{beat.text}</code></p><p role="alert">{message}</p></>
  }
  const trace = buildTrace(beat.input)
  const found = trace.frames.find(f => f.phase === 'record' && f.snapshot.right !== null && f.snapshot.right - f.snapshot.left + 1 === trace.result)
  return <>
    <p>nums = [{beat.input.nums.join(', ')}], limit = {beat.input.limit}</p>
    <Values nums={beat.input.nums} from={found.snapshot.left} to={found.snapshot.right} />
    <p role="status">Answer: {trace.result}</p>
    <p>{beat.narration}</p>
  </>
}

function ImplementationScene({ beat, run }) {
  const { snapshot: s } = beat.step
  return <>
    <p>{beat.narration}</p>
    <Values nums={run.input.nums} from={s.left} to={s.right ?? -1} />
    <Queue label="Max queue (front is the window maximum)" indices={s.maxQueue} nums={run.input.nums} />
    <Queue label="Min queue (front is the window minimum)" indices={s.minQueue} nums={run.input.nums} />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const current = beat ?? getLearningSteps({ scene, run })[0]
  if (!current) return null
  if (EDGE_CASES[scene.id]) return <EdgeScene beat={{ ...current, input: EDGE_CASES[scene.id].input, text: EDGE_CASES[scene.id].text ?? null }} />
  if (current.step && run) return <ImplementationScene beat={current} run={run} />
  return <>
    <p>{current.narration}</p>
    {scene.id === 'input-output' && run && <Values nums={run.input.nums} />}
    {scene.id === 'expected-result' && run && <p role="status">Answer for this input: {run.result}</p>}
  </>
}
