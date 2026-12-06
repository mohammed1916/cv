// Scenes for the guided story. Each picture is drawn from the same trace frame the walkthrough uses.
import { answerFor, edgeExamples, UPPER_BOUND } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const cell = (hot, mark) => ({
  minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 0', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : mark ? 'var(--surface2)' : 'var(--surface)',
  color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// Cells 1 to n: the candidate d is highlighted, and every divisor found so far is marked.
function CandidateCells({ n, d = -1, found = [] }) {
  return <div aria-label={`Candidates 1 to ${n}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
    {Array.from({ length: n }, (_, i) => i + 1).map(value => <span key={value} style={cell(value === d, found.includes(value))}>{value}</span>)}
  </div>
}

// Shows a number with its divisors and the resulting answer.
function DivisorStrip({ n }) {
  const { divisors, result } = answerFor(n)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>n = {n}</span>
    <CandidateCells n={n} found={divisors} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Divisors">
      {divisors.map(d => <span key={d} style={chip}>{d}</span>)}
    </div>
    <output aria-label="Answer for this example">{`${divisors.length} divisor(s) → ${result ? 'true' : 'false'}`}</output>
  </div>
}

// Divisor pairs (d, n / d) for a number, with d up to its square root.
function DivisorPairs({ n }) {
  const pairs = []
  for (let d = 1; d * d <= n; d++) if (n % d === 0) pairs.push([d, n / d])
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>n = {n}</span>
    <div aria-label="Divisor pairs" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {pairs.map(([a, b]) => <span key={a} style={chip}>{a} × {b}</span>)}
    </div>
  </div>
}

// The candidate being tested and the divisors found so far, for one scan beat.
function ScanState({ step }) {
  const hit = step.found.includes(step.d)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <CandidateCells n={step.n} d={step.d} found={step.found} />
    <span style={chip} aria-label="Candidate">d = {step.d}</span>
    <output aria-label="Scan result">{hit ? `${step.d} divides ${step.n}` : `${step.d} does not divide ${step.n}`}</output>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Divisors found">
      {step.found.map(d => <span key={d} style={chip}>{d}</span>)}
    </div>
  </div>
}

// The final count of divisors compared with three.
function CountCompare({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>{step.found.length} divisor(s) vs 3</span>
    <output aria-label="Answer">{step.result ? 'Exactly three: true' : 'Not three: false'}</output>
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
  if (id === 'divisor-pairs') return <DivisorPairs n={12} />
  if (id === 'square-root-bound') return <DivisorPairs n={36} />
  if (id === 'prime-square-shape' || id === 'chosen-approach') return <DivisorStrip n={edgeExamples.primeSquare} />
  if (id === 'scan' && beat?.step) return <ScanState step={beat.step} />
  if (id === 'done' && beat?.step) return <CountCompare step={beat.step} />
  return null
}
