// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { edgeExamples, overlapExample, answerFor } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const STAGES = ['c', 'r', 'o', 'a']

// Short strings are shown letter by letter; the 500-letter boundary input is described instead.
function Letters({ text }) {
  if (text.length > 20) return <small style={{ color: 'var(--text-dim)' }}>{text.length} letters: {text.slice(0, 5)} repeated {text.length / 5} times</small>
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {[...text].map((ch, i) => <span key={i} style={chip}>{ch}</span>)}
  </div>
}

function Example({ text, note }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Letters text={text} />
    <output aria-label="Answer for this example">{`${note}: ${answerFor(text)}`}</output>
  </div>
}

// Trace beat for the implementation scenes: the stage counters after this operation.
function StepState({ run, step }) {
  const snap = step.snapshot
  return <>
    <IndexedSequence label="Sound stream" length={run.input.length} valueAt={i => run.input[i]} active={snap.current} />
    <div className="algorithm-sequence">
      <p><strong>{step.message}</strong></p>
      <ul>
        {STAGES.map((letter, i) => <li key={letter}>After {letter}, waiting for {STAGES[i + 1] ?? 'k'}: {snap.waiting[i]}</li>)}
      </ul>
      <p>Frogs mid-croak now: {snap.frogs} · largest so far: {snap.best}</p>
    </div>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.step && run) return <StepState run={run} step={beat.step} />
  if (id === 'input-output') return <>
    <p>Input: a string of the letters c, r, o, a and k. Output: the fewest frogs, or -1.</p>
    {run && <Letters text={run.input} />}
  </>
  if (id === 'expected-answer') return <output aria-label="Expected answer">{`Answer for this input: ${run ? run.result : ''}`}</output>
  if (id === 'letter-order-rule') return <>
    <p>A complete croak reads c, r, o, a, k in order.</p>
    <Letters text="croak" />
  </>
  if (id === 'frog-overlap-rule') return <>
    <p>Two croaks overlap, so two frogs are needed at once.</p>
    <Example text={overlapExample} note="Frogs needed" />
  </>
  if (id in edgeExamples) return <>
    <p>{beat?.narration ?? scene.title}</p>
    <Example text={edgeExamples[id]} note="Answer" />
  </>
  return <p>{beat?.narration ?? scene.title}</p>
}
