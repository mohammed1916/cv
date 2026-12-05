// Scene visuals for the guided story. Each picture reads from the fixed edge run, the workspace run, or one trace frame.
import { EDGE_SCENES, edgeRun, ALTERNATIVES, getLearningSteps, gcd, IMPLEMENTATION_PHASE } from './learningSteps.js'

export { getLearningSteps }

const DEFAULT_N = 6

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

const CELL = { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 6, border: '1px solid var(--border)' }
const CELL_KIND = {
  todo: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed' },
  kept: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  skip: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5, textDecoration: 'line-through' },
  out: { background: 'transparent', color: 'var(--text)', opacity: 0.25 },
}

const fractionOf = text => {
  const [num, den] = text.split('/').map(Number)
  return { num, den }
}

function Fractions({ items }) {
  if (!items.length) return <p role="status">The answer is an empty list.</p>
  return <div className="guided-learning__pieces" aria-label="Fractions">{items.map(item => <Chip key={item} label={item} />)}</div>
}

// Kept fractions counted per denominator. One column per denominator, so the growth across the run is visible.
function DenominatorBars({ result, n }) {
  if (n < 2) return null
  const dens = Array.from({ length: n - 1 }, (_, i) => i + 2)
  const counts = dens.map(den => ({ den, count: result.filter(f => fractionOf(f).den === den).length }))
  const max = Math.max(1, ...counts.map(c => c.count))
  return <figure aria-label="Kept fractions per denominator" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 80 }}>
      {counts.map(({ den, count }) => <span key={den} title={`denominator ${den}: ${count}`} style={{
        flex: '1 1 0', minWidth: 3, maxWidth: 18, height: `${Math.max(2, (count / max) * 80)}px`,
        background: 'var(--primary)', borderRadius: '3px 3px 0 0',
      }} />)}
    </div>
    <figcaption>Each bar counts the kept fractions with that denominator, from 2 to {n}. The tallest bar has {max} fraction{max === 1 ? '' : 's'}.</figcaption>
  </figure>
}

// Every numerator for one denominator. Filled cells are in lowest terms, struck cells share a factor with the denominator.
// `checked` numerators have been tested; `current` is the numerator being examined.
function NumeratorStrip({ den, checked = den - 1, current = -1 }) {
  const nums = Array.from({ length: den - 1 }, (_, i) => i + 1)
  return <figure aria-label={`Numerators for denominator ${den}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {nums.map(num => {
        const kind = num > checked ? 'todo' : gcd(num, den) === 1 ? 'kept' : 'skip'
        return <span key={num} style={{ ...CELL, ...CELL_KIND[kind], fontWeight: num === current ? 700 : 400, outline: num === current ? '2px solid var(--text)' : undefined }}>{num}/{den}</span>
      })}
    </div>
    <figcaption>Denominator {den}: filled cells are kept, struck cells share a factor with {den}, dashed cells are not tested yet.</figcaption>
  </figure>
}

// Every numerator for one denominator with its gcd, so the gcd that decides each fraction is visible.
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

// Pairs for denominators up to n. Numerators at or above the denominator are outside the loops; the rest are kept or skipped by gcd.
function PairGrid({ n }) {
  const size = Math.min(n, 10)
  const dens = Array.from({ length: Math.max(size - 1, 0) }, (_, i) => i + 2)
  const nums = Array.from({ length: Math.max(size - 1, 0) }, (_, i) => i + 1)
  return <figure aria-label={`Pairs with denominator up to ${size}`} style={{ margin: '8px 0', overflowX: 'auto' }}>
    <table className="guided-table" style={{ borderCollapse: 'separate', borderSpacing: 3 }}>
      <thead><tr><th>num over den</th>{dens.map(den => <th key={den}>{den}</th>)}</tr></thead>
      <tbody>{nums.map(num => <tr key={num}>
        <th>{num}</th>
        {dens.map(den => {
          if (num >= den) return <td key={den} style={{ ...CELL, ...CELL_KIND.out }}>-</td>
          const kind = gcd(num, den) === 1 ? 'kept' : 'skip'
          return <td key={den} style={{ ...CELL, ...CELL_KIND[kind] }}>{num}/{den}</td>
        })}
      </tr>)}</tbody>
    </table>
    <figcaption>{n > size ? `Showing denominators up to ${size} of the ${n} in this run. ` : ''}Dashes are outside the loops. Filled cells are kept and struck cells share a factor.</figcaption>
  </figure>
}

// Four sample pairs so the gcd test can be seen on real numbers.
const SAMPLE_PAIRS = [[2, 4], [3, 4], [4, 6], [5, 6]]

const divisorsOf = x => Array.from({ length: x }, (_, i) => i + 1).filter(d => x % d === 0)

function GcdSamples() {
  return <>
    <table className="guided-table">
      <thead><tr><th>Pair</th><th>gcd</th><th>Lowest terms?</th></tr></thead>
      <tbody>{SAMPLE_PAIRS.map(([a, b]) => <tr key={`${a}/${b}`}><td>{a}/{b}</td><td>{gcd(a, b)}</td><td>{gcd(a, b) === 1 ? 'yes' : 'no'}</td></tr>)}</tbody>
    </table>
    <figure aria-label="Shared divisors of each sample pair" style={{ margin: '8px 0' }}>
      {SAMPLE_PAIRS.map(([a, b]) => {
        const da = divisorsOf(a), db = divisorsOf(b)
        return <div key={`${a}/${b}`} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '4px 0' }}>
          <span style={{ minWidth: 52, fontFamily: 'monospace' }}>{a}/{b}</span>
          {da.map(d => <span key={`a${d}`} style={{ ...CELL, ...CELL_KIND[db.includes(d) && d > 1 ? 'kept' : 'todo'], minWidth: 0, padding: '2px 4px' }}>{d}</span>)}
          <span>|</span>
          {db.map(d => <span key={`b${d}`} style={{ ...CELL, ...CELL_KIND[da.includes(d) && d > 1 ? 'kept' : 'todo'], minWidth: 0, padding: '2px 4px' }}>{d}</span>)}
        </div>
      })}
      <figcaption>Divisors of the top on the left and the bottom on the right. A filled divisor above 1 is shared, and a shared divisor means the fraction reduces.</figcaption>
    </figure>
  </>
}

// Fractions with the same value as a base fraction, for the denominators up to n. Only the base in lowest terms is kept.
function EquivalentFamily({ n }) {
  const bases = [[1, 2], [1, 3], [2, 3]]
  return <figure aria-label="Fractions with the same value" style={{ margin: '8px 0' }}>
    {bases.map(([a, b]) => {
      const family = Array.from({ length: Math.floor(n / b) }, (_, i) => i + 1).map(k => ({ num: a * k, den: b * k }))
      return <div key={`${a}/${b}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '4px 0' }}>
        <span style={{ minWidth: 60, fontFamily: 'monospace' }}>value {a}/{b}</span>
        {family.map(({ num, den }) => <span key={den} style={{ ...CELL, ...CELL_KIND[gcd(num, den) === 1 ? 'kept' : 'skip'] }}>{num}/{den}</span>)}
      </div>
    })}
    <figcaption>Each row is one value with every representation whose denominator is at most {n}. Only the filled entry is in lowest terms, so only it is listed.</figcaption>
  </figure>
}

// Euclid steps for one sample pair. Each row is the pair the algorithm holds, and the last row with a zero gives the gcd.
const EUCLID_PAIR = [64, 35]
function EuclidChain() {
  const rows = []
  let [x, y] = EUCLID_PAIR
  while (y) { rows.push([x, y]); [x, y] = [y, x % y] }
  rows.push([x, y])
  return <figure aria-label="Euclid steps" style={{ margin: '8px 0' }}>
    <ol style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
      {rows.map(([a, b], i) => <li key={i} style={{ ...CELL, ...CELL_KIND[i === rows.length - 1 ? 'kept' : 'todo'] }}>({a}, {b})</li>)}
    </ol>
    <figcaption>gcd({EUCLID_PAIR[0]}, {EUCLID_PAIR[1]}) = {rows.at(-1)[0]}, so {EUCLID_PAIR[0]}/{EUCLID_PAIR[1]} is in lowest terms. Each row replaces the pair with (b, a mod b).</figcaption>
  </figure>
}

// Input boundaries drawn as a row, with the rejected values outside the accepted range.
function InputRange() {
  const marks = [[0, 'rejected', 'out'], [1, 'smallest', 'todo'], [100, 'largest', 'todo'], [101, 'rejected', 'out']]
  return <figure aria-label="Accepted input range" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {marks.map(([value, label, kind]) => <span key={value} style={{ ...CELL, ...CELL_KIND[kind], minWidth: 64 }}>{value}<br /><small>{label}</small></span>)}
    </div>
    <figcaption>Values from 1 to 100 are accepted. 0 and 101 are outside the range.</figcaption>
  </figure>
}

function AlternativesTable({ id }) {
  return <table className="guided-table">
    <thead><tr><th>Approach</th><th>Cost</th><th>Note</th></tr></thead>
    <tbody>{ALTERNATIVES.map(alt => <tr key={alt.id} data-current={alt.id === id || undefined}><td>{alt.name}</td><td>{alt.time}</td><td>{alt.note}</td></tr>)}</tbody>
  </table>
}

// One implementation frame: the numerators of the current denominator, with the tested ones coloured by their gcd.
function ImplementationStrip({ step, phase }) {
  const { den, num } = step.snapshot
  if (den === null || den === undefined) return <p>No denominator is chosen yet, so there is nothing to test.</p>
  const checked = phase === 'denominator' ? 0 : phase === 'numerator' ? num - 1 : num
  const current = phase === 'numerator' || phase === 'check' || phase === 'keep' || phase === 'skip' ? num : -1
  return <NumeratorStrip den={den} checked={checked} current={current} />
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const n = run?.input ?? DEFAULT_N

  const edge = EDGE_SCENES.find(item => item.id === id)
  if (edge) {
    const sample = edgeRun(id)
    return <>
      <p>Fixed example n = {edge.n}. This scene uses that input, whatever the example above is set to.</p>
      {id === 'edge-input-limits' ? <InputRange /> : null}
      <Fractions items={sample.result} />
      {edge.focus && <NumeratorStrip den={edge.focus} />}
      {edge.focus && <FocusTable den={edge.focus} />}
      {!edge.focus && id !== 'edge-input-limits' && <DenominatorBars result={sample.result} n={edge.n} />}
      <p>Fractions listed: {sample.result.length}</p>
    </>
  }

  if (IMPLEMENTATION_PHASE[id]) {
    const step = beat?.step
    if (!step) return <p>This operation is not needed for the current input.</p>
    const phase = IMPLEMENTATION_PHASE[id]
    const { n: limit, den, num, g, kept, recent } = step.snapshot
    return <>
      <p>Denominator limit n = {limit}. Current candidate: {num !== null && den !== null ? `${num}/${den}` : 'none yet'}</p>
      <p>{g !== null && (phase === 'check' || phase === 'keep' || phase === 'skip') ? `gcd(${num}, ${den}) = ${g}` : 'The gcd appears after a numerator is checked.'}</p>
      {phase === 'done' ? <DenominatorBars result={run?.result ?? []} n={limit} /> : <ImplementationStrip step={step} phase={phase} />}
      <p>Kept so far: {kept}</p>
      <Fractions items={recent} />
    </>
  }

  if (id === 'problem-question' || id === 'problem-output') {
    const result = run?.result ?? []
    return <>
      <Fractions items={result} />
      <DenominatorBars result={result} n={n} />
    </>
  }
  if (id === 'int-reduced-test') return <GcdSamples />
  if (id === 'int-one-form') return <EquivalentFamily n={n} />
  if (id === 'int-proper-pairs') return <PairGrid n={n} />
  if (id.startsWith('alt-')) return <>
    <p>This run checks {n * (n - 1) / 2} pairs with numerator below denominator.</p>
    <PairGrid n={n} />
    <AlternativesTable id={id} />
  </>
  if (id === 'select-euclid') return <>
    <EuclidChain />
    <AlternativesTable id="alt-euclid" />
  </>
  return null
}
