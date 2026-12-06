// Scenes for the guided story. Each picture uses the same half-side search the walkthrough runs.
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'
export { getLearningSteps }

const MAX_K = 100000
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
// Apples inside a square plot with half-side k, same closed form the solver uses.
const apples = k => 2 * k * (k + 1) * (2 * k + 1)
// Log scale keeps small half-sides visible on the bar.
const place = k => (Math.log(Math.max(1, k)) / Math.log(MAX_K)) * 100

// Search range over half-sides 1 to 100000 on a log scale. Shows the window, the probe, and the verdict colour.
function RangeBar({ lo, hi, mid = null, verdict = null }) {
  const left = place(lo), right = place(hi)
  return <figure aria-label={`Half-side range ${lo} to ${hi}`} style={{ margin: '8px 0', width: '100%' }}>
    <div style={{ position: 'relative', height: 22, borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }}>
      <div style={{ position: 'absolute', left: `${left}%`, width: `${Math.max(right - left, 0.5)}%`, top: 0, bottom: 0, background: 'var(--surface2)', borderRadius: 6 }} />
      {mid !== null && <div aria-label="Probe" style={{ position: 'absolute', left: `${place(mid)}%`, top: -4, bottom: -4, width: 4, marginLeft: -2, borderRadius: 2, background: verdict ? 'var(--primary)' : 'var(--text)' }} />}
    </div>
    <figcaption style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: '0.85em' }}>
      <span>k = {lo}</span>
      {mid !== null && <span>probe k = {mid}</span>}
      <span>k = {hi}</span>
    </figcaption>
  </figure>
}

// A square plot with half-side k. Small k shows its cells; large k is drawn as an outline with a centre mark.
function Plot({ k, label }) {
  const side = 2 * k + 1
  const small = side <= 9
  return <figure aria-label={`Plot with half-side ${k}`} style={{ margin: '8px 0', display: 'grid', justifyItems: 'center', gap: 4 }}>
    <div style={{
      display: 'grid', gridTemplateColumns: small ? `repeat(${side}, 14px)` : undefined, gap: 2,
      width: small ? undefined : 120, height: small ? undefined : 120, border: '2px solid var(--primary)', padding: small ? 0 : 0,
    }}>
      {small && Array.from({ length: side * side }, (_, index) => {
        const centre = index === Math.floor(side * side / 2)
        return <span key={index} style={{ width: 14, height: 14, borderRadius: 3, background: centre ? 'var(--primary)' : 'var(--surface2)' }} />
      })}
    </div>
    <figcaption>{label ?? `Half-side ${k}: perimeter ${8 * k}.`}</figcaption>
  </figure>
}

// Needed count against the count the probe holds.
function CountCompare({ needed, total }) {
  if (needed === undefined || total === null || total === undefined) return null
  const enough = total >= needed
  return <div aria-label="Apple count against target" style={{ display: 'grid', gap: 4, margin: '6px 0' }}>
    <span style={chip}>needed {needed}</span>
    <span style={{ ...chip, borderColor: enough ? 'var(--primary)' : 'var(--border)' }}>holds {total}: {enough ? 'enough' : 'not enough'}</span>
  </div>
}

// Rings for k = 1, 2, 3 with their totals, to show the count grows with k.
function RingGrowth() {
  return <div aria-label="Apples per half-side" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'end' }}>
    {[1, 2, 3].map(k => <Plot key={k} k={k} label={`k = ${k}: ${apples(k)} apples`} />)}
  </div>
}

// The authored target and the half-side the search returns, with the counts on either side of it.
function EdgeExample({ example }) {
  const needed = edgeExamples[example]
  const result = buildTrace({ needed }).result
  const k = result / 8
  return <section aria-label="Edge example" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <span style={chip}>needs {needed} apples</span>
    <div style={{ display: 'flex', gap: 10, alignItems: 'end', flexWrap: 'wrap', justifyContent: 'center' }}>
      <Plot k={k - 1} label={`k = ${k - 1}: ${apples(k - 1)} apples, not enough`} />
      <Plot k={k} label={`k = ${k}: ${apples(k)} apples, smallest enough`} />
    </div>
    <output aria-label="Perimeter">Perimeter: {result}</output>
  </section>
}

// One probe from the trace: the window, the probe square, the count against the target.
function ProbeState({ step, needed }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <RangeBar lo={step.lo} hi={step.hi} mid={step.mid} verdict={step.verdict} />
    {step.mid !== null && <Plot k={step.mid} />}
    <CountCompare needed={needed} total={step.total} />
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const needed = run?.input?.needed

  if (beat?.step) {
    if (beat.step.phase === 'done') return <>
      <p>{beat.narration}</p>
      <Plot k={beat.step.lo} label={`Smallest half-side ${beat.step.lo}: perimeter ${beat.step.result}.`} />
      <output aria-label="Perimeter">Perimeter: {beat.step.result}</output>
    </>
    return <>
      <p>{beat.narration}</p>
      <ProbeState step={beat.step} needed={needed} />
    </>
  }

  if (edgeScenes[id]) {
    const { example, text } = edgeScenes[id]
    return <>
      <p>{text}</p>
      {example && <EdgeExample example={example} />}
    </>
  }

  const text = beat?.narration ?? scene.title
  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    {needed !== undefined && <span style={chip}>needs {needed} apples</span>}
    {run?.result !== undefined && <p>Result for the current input: <output>Perimeter {run.result}</output></p>}
  </>
  if (id === 'intuition-growth' || id === 'intuition-ring') return <>
    <p>{text}</p>
    <RingGrowth />
  </>
  if (id === 'intuition-halve' || id === 'chosen-strategy') return <>
    <p>{text}</p>
    <RangeBar lo={1} hi={MAX_K} mid={Math.floor((1 + MAX_K) / 2)} />
    {needed !== undefined && <CountCompare needed={needed} total={null} />}
  </>
  if (id === 'alternatives-linear' || id === 'alternatives-rings') return <>
    <p>{text}</p>
    <RingGrowth />
  </>
  if (id === 'alternatives-root') return <>
    <p>{text}</p>
    <Plot k={Math.round(Math.cbrt(needed ?? 1000) / 2)} label="A rough cube-root estimate of the half-side" />
  </>
  return <p>{text}</p>
}
