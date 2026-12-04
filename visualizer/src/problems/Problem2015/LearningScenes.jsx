// Scenes for the guided story. Each edge case has its own scene; phase scenes draw their beats from the trace.
import { edgeExamples, describeSegments } from './learningSteps.js'
import { buildTrace } from './algorithm.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

const EDGE_EXAMPLE = {
  'edge-membership': 'membership', 'edge-gap': 'gap', 'edge-single-building': 'single', 'edge-coordinate-limits': 'single',
  'edge-adjacent-equal': 'adjacent', 'edge-touching-different': 'touching', 'edge-stacked-same-span': 'stacked', 'edge-floor-rounding': 'stacked',
}

// Input of the example, drawn as chips, with the segments the solver reports for it.
function ExampleResult({ example }) {
  const input = edgeExamples[example]
  const { result } = buildTrace(input)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {input.map(([s, e, h], i) => <span key={i} style={chip}>[{s}, {e}) h{h}</span>)}
    </div>
    <output aria-label="Segments for this example">{describeSegments(result)}</output>
  </div>
}

// Phase scene: the state after this trace step.
function StepState({ step }) {
  const { points = [], segments = [], sum, count } = step.snapshot ?? {}
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>running sum {sum} · running count {count}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Boundaries">
      {points.map(p => <span key={p} style={chip}>{p}</span>)}
    </div>
    <output aria-label="Segments so far">{describeSegments(segments)}</output>
  </div>
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 10 buildings as [start, end, height]. Output: the segments with their floored average.</p>
    <ExampleResult example="membership" />
  </>
  if (id === 'expected-answer') return <>
    <p>Each segment reports one floored average. Equal neighbours are merged.</p>
    <ExampleResult example="gap" />
  </>
  if (EDGE_EXAMPLE[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleResult example={EDGE_EXAMPLE[id]} />
  </>
  if (beat?.step) return <StepState step={beat.step} />
  return <p>{beat?.narration ?? scene.title}</p>
}
