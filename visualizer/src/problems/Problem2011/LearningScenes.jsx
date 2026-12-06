// Scenes for the guided story. Each picture is drawn from the same trace the walkthrough uses.
import { edgeExamples, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

const sign = op => (op.includes('+') ? 1 : -1)

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 6px', border: `${active ? 2 : 1}px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
  borderRadius: 6, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)',
})

// Each operation is three characters. The middle character is the sign, so it is drawn highlighted.
function OpsRow({ ops, index = -1 }) {
  return <ol aria-label="Operations" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {ops.map((op, i) => <li key={i} style={chip(i === index)} aria-label={`${op}, sign ${op[1]}`}>
      {[...op].map((ch, k) => <span key={k} style={{
        fontWeight: k === 1 ? 700 : 400, color: k === 1 ? 'var(--primary)' : 'var(--text)',
        textDecoration: k === 1 ? 'underline' : 'none',
      }}>{ch}</span>)}
    </li>)}
  </ol>
}

// A number line from the lowest to the highest value reached. The ghost marks the value before the step.
function ValueLine({ values, current, previous = null }) {
  const lo = Math.min(0, ...values)
  const hi = Math.max(0, ...values)
  const span = hi - lo || 1
  const at = v => `${((v - lo) / span) * 100}%`
  const marker = (v, style) => <span aria-hidden="true" style={{
    position: 'absolute', left: at(v), top: -4, width: 12, height: 12, marginLeft: -6, borderRadius: '50%', ...style,
  }} />
  return <figure aria-label={`Value line, X = ${current}`} style={{ margin: '12px 0' }}>
    <div style={{ position: 'relative', height: 4, margin: '8px 6px', background: 'var(--border)', borderRadius: 2 }}>
      <span style={{ position: 'absolute', left: at(0), top: 8, transform: 'translateX(-50%)', fontFamily: 'monospace', fontSize: 12 }}>0</span>
      {previous !== null && previous !== current && marker(previous, { border: '2px solid var(--primary)', background: 'transparent', boxSizing: 'border-box' })}
      {marker(current, { background: 'var(--primary)' })}
    </div>
    <figcaption style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 12 }}>
      <span>{lo}</span>
      <span>X = {current}{previous !== null && previous !== current ? ` (was ${previous})` : ''}</span>
      <span>{hi}</span>
    </figcaption>
  </figure>
}

// The value before a frame, rebuilt from the frame's own snapshot (no extra trace fields needed).
function beforeOf(snapshot) {
  const { ops, index, x } = snapshot
  return index >= 0 ? x - sign(ops[index]) : 0
}

function FrameView({ frame }) {
  const { ops, index, x } = frame.snapshot
  const before = beforeOf(frame.snapshot)
  const values = buildTrace(ops).frames.map(f => f.snapshot.x)
  if (frame.phase === 'start') return <>
    <OpsRow ops={ops} />
    <ValueLine values={values} current={0} />
    <p>X starts at 0, before any operation is read.</p>
  </>
  if (frame.phase === 'done') return <>
    <OpsRow ops={ops} index={ops.length - 1} />
    <ValueLine values={values} current={x} />
    <p>After all {ops.length} operations, X = <strong>{x}</strong>.</p>
  </>
  const op = ops[index]
  return <>
    <OpsRow ops={ops} index={index} />
    <p>Operation {index + 1} is <code>{op}</code>. Its middle character is <strong>{op[1]}</strong>, so X changes by {sign(op) > 0 ? '+1' : '-1'}.</p>
    <ValueLine values={values} current={x} previous={before} />
  </>
}

function Answer({ ops }) {
  const { result } = buildTrace(ops)
  return <output aria-label="Answer for this example">{`X = ${result}`}</output>
}

function EdgeView({ ops }) {
  const trace = buildTrace(ops)
  const values = trace.frames.filter(f => f.phase === 'op').map(f => f.snapshot.x)
  return <>
    <OpsRow ops={ops} />
    <ValueLine values={[0, ...values]} current={trace.result} />
    <p>Values after each operation: {values.join(', ')}.</p>
    <Answer ops={ops} />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 100 strings, each one ++X, X++, --X or X--. Output: the integer value of X.</p>
    {run && <OpsRow ops={run.input} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, X ends at:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
    {run && <ValueLine values={buildTrace(run.input).frames.map(f => f.snapshot.x)} current={run.result} />}
  </>
  if (id === 'edge-one-increment') return <EdgeView ops={edgeExamples.singleUp} />
  if (id === 'edge-one-decrement') return <EdgeView ops={edgeExamples.singleDown} />
  if (id === 'edge-all-decrements') return <EdgeView ops={edgeExamples.decrements} />
  if (id === 'edge-cancel') return <EdgeView ops={edgeExamples.cancel} />
  if (id === 'edge-operator-position') return <EdgeView ops={edgeExamples.mixedPosition} />
  if (id === 'edge-max-length') return <>
    <p>Up to 100 operations. This example uses 100: 60 increments then 40 decrements.</p>
    <EdgeView ops={edgeExamples.longRun} />
  </>
  if (id === 'edge-empty-rejected') return <p role="note">An empty list is rejected by the input check, so no trace runs.</p>
  if (id === 'edge-malformed-rejected') return <>
    <p role="note">A token such as X+ is rejected by the input check, so no trace runs.</p>
    <OpsRow ops={['X+']} />
  </>
  if (id === 'sign-decides') return <>
    <p>The middle character is the sign. X++ and ++X both have a plus there; --X and X-- both have a minus.</p>
    <OpsRow ops={['X++', '++X', '--X', 'X--']} />
  </>
  if (id === 'one-running-value') return <>
    <OpsRow ops={['X++', 'X++', '--X']} />
    <p>One value is updated in place after each operation.</p>
    <EdgeView ops={['X++', 'X++', '--X']} />
  </>
  if (id === 'order-does-not-matter') return <>
    <OpsRow ops={['++X', 'X++']} />
    <p>Both spellings add one.</p>
  </>
  if (id === 'count-both-signs') return <>
    <OpsRow ops={['X++', '--X', 'X++']} />
    <p>Two pluses and one minus: 2 - 1 = 1.</p>
    <p>{beat?.narration ?? ''}</p>
  </>
  if (id === 'literal-table' || id === 'simulate-running-value' || id === 'chosen-strategy') {
    return <p>{beat?.narration ?? ''}</p>
  }
  if (beat?.step) return <FrameView frame={beat.step} />
  if (run && (id === 'start' || id === 'op' || id === 'done')) {
    return <>{run.frames.filter(f => f.phase === id).map((f, i) => <FrameView key={i} frame={f} />)}</>
  }
  return null
}
