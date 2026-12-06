// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeExampleFor, solveExample } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = {
  fontFamily: 'monospace', padding: '4px 8px', color: 'var(--text)',
  border: '1px solid var(--border)', background: 'var(--surface2)',
}

function StringRow({ values, target = -1, label }) {
  return <ol aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, justifyContent: 'center' }}>
    {values.map((value, i) => <li key={i} style={{ ...chip, border: i === target ? '2px solid var(--primary)' : chip.border }}>{value}</li>)}
  </ol>
}

// Each string as a column whose height is its digit count. Length is the first sort key, so taller columns sort later.
function LengthColumns({ values, target = -1, label }) {
  const longest = Math.max(1, ...values.map(v => v.length))
  return <figure aria-label={label} style={{ margin: 0 }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, justifyContent: 'center', minHeight: 90 }}>
      {values.map((value, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{value.length}</span>
        <span aria-label={`Column ${value}`} style={{
          width: 28, height: `${(value.length / longest) * 60}px`, minHeight: 6, borderRadius: 4,
          background: i === target ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)',
        }} />
        <span style={{ fontFamily: 'monospace', fontWeight: i === target ? 700 : 400 }}>{value}</span>
      </div>)}
    </div>
    <figcaption>Column height is the digit count, the first sort key.</figcaption>
  </figure>
}

// A worked example for an edge-case scene: the ascending order and the position of the answer.
function ExampleAnswer({ example }) {
  const { ordered, target, answer, k } = solveExample(example)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <StringRow values={ordered} target={target} label="Ascending order for this example" />
    <output aria-label="Answer for this example">{`k = ${k} → ${answer}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>The visual below shows the input exactly as entered.</p>
    {run && <StringRow values={run.input.nums} label="Input strings" />}
    {run && <small>k = {run.input.k}</small>}
  </>
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>
  if (edgeExampleFor[id]) return <ExampleAnswer example={edgeExamples[edgeExampleFor[id]]} />
  if (id === 'edge-leading-zero') return <p role="note">The check accepts only canonical decimal strings, so this input is rejected before the trace starts.</p>
  if (beat?.step) {
    const { snapshot, message } = beat.step
    const showInput = beat.step.phase === 'start'
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p><strong>{message}</strong></p>
      {showInput
        ? <><StringRow values={run?.input?.nums ?? []} label="Input order" />
          <LengthColumns values={run?.input?.nums ?? []} label="Input lengths" /></>
        : <><LengthColumns values={snapshot.ordered} target={snapshot.position} label="Ascending order by length" />
          <StringRow values={snapshot.ordered} target={snapshot.position} label="Ascending order" />
          {snapshot.position >= 0 && <small>Position {snapshot.position} from the start; the {snapshot.ordered.length - snapshot.position} values from here to the end include the answer.</small>}</>}
    </div>
  }
  return null
}
