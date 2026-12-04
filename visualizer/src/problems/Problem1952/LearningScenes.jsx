// Scenes for the guided story. Each edge case has its own scene; implementation scenes show the trace beat.
import { answerFor, edgeExamples, UPPER_BOUND } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Shows a number with its divisors and the resulting answer.
function DivisorStrip({ n }) {
  const { divisors, result } = answerFor(n)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>n = {n}</span>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Divisors">
      {divisors.map(d => <span key={d} style={chip}>{d}</span>)}
    </div>
    <output aria-label="Answer for this example">{`${divisors.length} divisor(s) → ${result ? 'true' : 'false'}`}</output>
  </div>
}

// The candidate being tested and the divisors found so far, for one scan beat.
function ScanState({ step }) {
  const hit = step.found.includes(step.d)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip} aria-label="Candidate">d = {step.d}</span>
    <output aria-label="Scan result">{hit ? `${step.d} divides ${step.n}` : `${step.d} does not divide ${step.n}`}</output>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Divisors found">
      {step.found.map(d => <span key={d} style={chip}>{d}</span>)}
    </div>
  </div>
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id
  if (id === 'input-output') return <DivisorStrip n={edgeExamples.compositeSquare} />
  if (id === 'expected-answer') return <DivisorStrip n={edgeExamples.primeSquare} />
  if (id === 'edge-one') return <DivisorStrip n={edgeExamples.one} />
  if (id === 'edge-prime') return <DivisorStrip n={edgeExamples.prime} />
  if (id === 'edge-prime-square') return <DivisorStrip n={edgeExamples.primeSquare} />
  if (id === 'edge-near-square') return <DivisorStrip n={edgeExamples.nearSquare} />
  if (id === 'edge-composite-square') return <DivisorStrip n={edgeExamples.compositeSquare} />
  if (id === 'edge-largest-prime-square') return <DivisorStrip n={edgeExamples.largestPrimeSquare} />
  if (id === 'edge-upper-bound') return <DivisorStrip n={UPPER_BOUND} />
  if (id === 'edge-out-of-range') return <p role="note">Allowed range: 1 to 100 in this visualizer.</p>
  if (id === 'divisor-pairs' || id === 'square-root-bound') return <DivisorStrip n={12} />
  if (id === 'prime-square-shape' || id === 'chosen-approach') return <DivisorStrip n={edgeExamples.primeSquare} />
  if (id === 'scan' && beat?.step) return <ScanState step={beat.step} />
  if (id === 'done' && beat?.step) return <output aria-label="Answer">{beat.step.result ? 'Exactly three: true' : 'Not three: false'}</output>
  return null
}
