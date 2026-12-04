// Scene visuals for the guided story. Each picture reads from a fixed edge run, the workspace run, or one trace frame.
import { EDGE_SCENES, edgeRun, ALTERNATIVES, getLearningSteps, gcd, IMPLEMENTATION_PHASE } from './learningSteps.js'

export { getLearningSteps }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

function Fractions({ items }) {
  if (!items.length) return <p role="status">The answer is an empty list.</p>
  return <div className="guided-learning__pieces" aria-label="Fractions">{items.map(item => <Chip key={item} label={item} />)}</div>
}

// Every numerator for one denominator, with the gcd that decides it.
function FocusTable({ den }) {
  const rows = Array.from({ length: den - 1 }, (_, i) => i + 1)
  return <table className="guided-table">
    <thead><tr><th>Fraction</th><th>gcd</th><th>Result</th></tr></thead>
    <tbody>{rows.map(num => {
      const g = gcd(num, den)
      return <tr key={num}><td>{num}/{den}</td><td>{g}</td><td>{g === 1 ? 'kept' : 'skipped'}</td></tr>
    })}</tbody>
  </table>
}

// Four sample pairs so the gcd test can be seen on real numbers.
const SAMPLE_PAIRS = [[2, 4], [3, 4], [4, 6], [5, 6]]

function GcdSamples() {
  return <table className="guided-table">
    <thead><tr><th>Pair</th><th>gcd</th><th>Lowest terms?</th></tr></thead>
    <tbody>{SAMPLE_PAIRS.map(([a, b]) => <tr key={`${a}/${b}`}><td>{a}/{b}</td><td>{gcd(a, b)}</td><td>{gcd(a, b) === 1 ? 'yes' : 'no'}</td></tr>)}</tbody>
  </table>
}

function AlternativesTable({ id }) {
  return <table className="guided-table">
    <thead><tr><th>Approach</th><th>Cost</th><th>Note</th></tr></thead>
    <tbody>{ALTERNATIVES.map(alt => <tr key={alt.id} data-current={alt.id === id || undefined}><td>{alt.name}</td><td>{alt.time}</td><td>{alt.note}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id

  const edge = EDGE_SCENES.find(item => item.id === id)
  if (edge) {
    const sample = edgeRun(id)
    return <>
      <p>Fixed example n = {edge.n}. This scene uses that input, whatever the example above is set to.</p>
      <Fractions items={sample.result} />
      {edge.focus && <FocusTable den={edge.focus} />}
      <p>Fractions listed: {sample.result.length}</p>
    </>
  }

  if (IMPLEMENTATION_PHASE[id]) {
    const step = beat?.step
    if (!step) return <p>This operation is not needed for the current input.</p>
    const { n, den, num, g, kept, recent } = step.snapshot
    return <>
      <p>Denominator limit n = {n}. Current candidate: {num !== null && den !== null ? `${num}/${den}` : 'none yet'}</p>
      <p>{g !== null ? `gcd(${num}, ${den}) = ${g}` : 'The gcd appears after a numerator is checked.'}</p>
      <p>Kept so far: {kept}</p>
      <Fractions items={recent} />
    </>
  }

  if (id === 'int-reduced-test') return <><GcdSamples /></>
  if (id.startsWith('alt-')) return <AlternativesTable id={id} />
  if (id === 'select-euclid') return <AlternativesTable id="alt-euclid" />
  if (id === 'problem-question' || id === 'problem-output') return <Fractions items={run?.result ?? []} />
  return null
}
