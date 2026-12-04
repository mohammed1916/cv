// Scenes for the guided story. Requirement and intuition scenes show an authored example; implementation scenes show the trace state.
import { edgeExamples, summarize } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Candies as chips with the block that is given away marked by the example's k.
function ExampleRow({ example }) {
  const { candies, k, answer } = summarize(example)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example candies">
      {candies.map((flavour, index) => <span key={index} style={chip}>{flavour}</span>)}
    </div>
    <small>k = {k}</small>
    <output aria-label="Answer for this example">{`Most flavours left: ${answer}`}</output>
  </div>
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { remaining = {}, distinct, best, l, r, message } = step
  const rows = Object.entries(remaining)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{message}</strong></p>
    {l >= 0 && <small>block from candy {l} to candy {r}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Kept flavour counts">
      {rows.length ? rows.map(([flavour, kept]) => <span key={flavour} style={chip}>{flavour} kept {kept}</span>) : <em>no candies kept</em>}
    </div>
    <output aria-label="Distinct flavours kept">{`Distinct flavours kept: ${distinct}`}</output>
    <small>best so far: {best}</small>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a JSON object with candies, an array of flavour numbers, and k, the block length. Output: one number, the most flavours that can remain.</p>
    {run && <p><small>Current input: candies [{run.input.candies.join(', ')}], k = {run.input.k}</small></p>}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>
  if (id === 'window-counts-rule') return <>
    <p>Flavours are counted, not candies. A flavour stays in the answer while at least one of its candies is kept.</p>
    <ExampleRow example={edgeExamples.smallestBlock} />
  </>
  if (id === 'window-slides' || id === 'restore-left' || id === 'positive-count') return <>
    <p>{beat?.narration}</p>
    <ExampleRow example={edgeExamples.smallestBlock} />
  </>
  if (id === 'edge-k-too-large' || id === 'edge-empty-row') return <p role="note">{beat?.narration}</p>
  if (beat?.example) return <>
    <p>{beat.narration}</p>
    <ExampleRow example={beat.example} />
  </>
  if (beat?.step) return <StepState step={beat.step} />
  return <p>{beat?.narration ?? ''}</p>
}
