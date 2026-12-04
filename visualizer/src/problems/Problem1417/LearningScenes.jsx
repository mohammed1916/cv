// Scenes for the guided story. Edge-case scenes show a fixed example; implementation scenes draw the trace beat.
import { buildTrace } from './algorithm'
import { edgeExamples } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

// Shows an input as chips and the answer the solver gives for it.
function Example({ text, label }) {
  const { result, frames } = buildTrace(text)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label={`${label} input`}>
      {[...text].map((c, i) => <span key={i} style={chip}>{c}</span>)}
    </div>
    <output aria-label={`${label} answer`}>{result === '' ? 'No valid arrangement: ""' : `Output: ${result}`}</output>
    <small>{frames.length} trace steps</small>
  </div>
}

// Trace beat for the implementation scenes: the message for this operation.
function StepState({ step }) {
  return <p><strong>{step.message}</strong></p>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a string of lowercase letters and digits. Output: a rearranged string, or an empty string.</p>
    <Example text="k4m9t2" label="Example" />
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result === '' ? '""' : run.result}</output>
  </>
  if (id === 'rule-alternate') return <>
    <p>Valid pattern: letter, digit, letter, digit.</p>
    <Example text="a1b2" label="Valid" />
  </>
  if (id === 'rule-count-gap') return <>
    <p>Two letters with one digit cannot be separated, so the counts are checked first.</p>
    <Example text={edgeExamples.impossible} label="Invalid" />
  </>
  if (id === 'edge-single-letter') return <>
    <p>Example: a single letter.</p>
    <Example text={edgeExamples.singleLetter} label="Single letter" />
  </>
  if (id === 'edge-single-digit') return <>
    <p>Example: a single digit.</p>
    <Example text={edgeExamples.singleDigit} label="Single digit" />
  </>
  if (id === 'edge-surplus-digit') return <>
    <p>Example: digits outnumber letters by one.</p>
    <Example text={edgeExamples.surplusDigit} label="Surplus digit" />
  </>
  if (id === 'edge-tie') return <>
    <p>Example: equal counts, so the letter group starts.</p>
    <Example text={edgeExamples.tie} label="Tie" />
  </>
  if (id === 'edge-impossible') return <>
    <p>Example: letters outnumber digits by two.</p>
    <Example text={edgeExamples.impossible} label="Impossible" />
  </>
  if (id === 'edge-only-one-kind') return <>
    <p>Example: letters only.</p>
    <Example text={edgeExamples.onlyOneKind} label="Letters only" />
  </>
  if (id === 'edge-empty') return <p role="note">An empty string is rejected by the input check, so no arrangement is shown.</p>
  if (beat?.step) return <StepState step={beat.step} />
  return <p role="status">{beat?.narration ?? scene.title}</p>
}
