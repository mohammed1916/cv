// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps.js'
import { buildTrace } from './algorithm.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Shows the two parity groups of an example and the answer the trace gives for it.
function GroupSummary({ nums }) {
  const { result, frames } = buildTrace({ nums })
  const pick = frames.find(frame => frame.phase === 'pick') ?? frames[frames.length - 1]
  const { even, odd } = pick
  const label = top => (top.v0 === null ? 'none' : `${top.v0} × ${top.c0}`)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example array">
      {nums.map((v, i) => <span key={i} style={chip}>{i % 2 === 0 ? 'even' : 'odd'} {i}: {v}</span>)}
    </div>
    <small>Most common even: {label(even)} · Most common odd: {label(odd)}</small>
    <output aria-label="Answer for this example">{`Fewest changes: ${result}`}</output>
  </div>
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { even, odd } = step
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.counted !== undefined && <small>position {step.counted} · {step.nums[step.counted]}</small>}
    {even && <small aria-label="Even group top two">Even: {even.v0 ?? 'none'} × {even.c0}, runner-up {even.v1 ?? 'none'} × {even.c1}</small>}
    {odd && <small aria-label="Odd group top two">Odd: {odd.v0 ?? 'none'} × {odd.c0}, runner-up {odd.v1 ?? 'none'} × {odd.c1}</small>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a list of positive integers, one per position, given as JSON. Output: the fewest values to change so the two parity groups each hold one value and those values differ.</p>
    {run && <GroupSummary nums={run.input.nums} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is the number of changes:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>
  if (id === 'alternating-rule') return <>
    <p>Even positions form one group and odd positions form the other. Each group must hold one value, and the two values must differ.</p>
    <GroupSummary nums={edgeExamples.tie} />
  </>
  if (id === 'edge-singleton') return <>
    <p>Example: a single value. Its group is the only one with content, so nothing else needs to change.</p>
    <GroupSummary nums={edgeExamples.single} />
  </>
  if (id === 'edge-alternating') return <>
    <p>Example: the array already alternates. Each group is uniform and the groups differ.</p>
    <GroupSummary nums={edgeExamples.alternating} />
  </>
  if (id === 'edge-all-equal') return <>
    <p>Example: every position holds the same value, so one group must change.</p>
    <GroupSummary nums={edgeExamples.allEqual} />
  </>
  if (id === 'edge-two-values') return <>
    <p>Example: two equal values in different groups. They must become different.</p>
    <GroupSummary nums={edgeExamples.twoValues} />
  </>
  if (id === 'edge-tie-breaks') return <>
    <p>Example: several values tie inside the even group. The smaller value is treated as the top choice.</p>
    <GroupSummary nums={edgeExamples.tie} />
  </>
  if (id === 'edge-shared-mode') return <>
    <p>Example: both groups peak on the same value, so one group uses its runner-up.</p>
    <GroupSummary nums={edgeExamples.tie} />
  </>
  if (id === 'edge-boundary-values') return <>
    <p>Example: the smallest and largest allowed values are counted like any others.</p>
    <GroupSummary nums={edgeExamples.alternating} />
  </>
  if (id === 'edge-max-length') return <>
    <p>Example: the longest visualized array, with one value everywhere.</p>
    <GroupSummary nums={edgeExamples.fullLength} />
  </>
  if (beat?.step) return <StepState step={beat.step} />
  return null
}
