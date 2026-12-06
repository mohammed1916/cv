// Scene pictures for the guided story. Each one reads the same run, or the same edge run, that its narration uses.
import { edgeRun } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const Chip = ({ label, current }) => <span className="guided-learning__piece" data-current={current ? 'true' : undefined}>{label}</span>

function BucketTable({ counts = {}, current }) {
  const products = Object.keys(counts).map(Number).sort((a, b) => a - b)
  if (!products.length) return <p>No pairs yet.</p>
  return <table className="guided-table">
    <thead><tr><th>Product</th><th>Pairs</th><th>Tuples added</th></tr></thead>
    <tbody>{products.map(p => {
      const c = counts[p]
      return <tr key={p} data-current={current === p ? 'true' : undefined}>
        <td>{p}</td><td>{c}</td><td>{8 * (c * (c - 1) / 2)}</td>
      </tr>
    })}</tbody>
  </table>
}

// Upper triangle of the value grid: each cell is one unordered pair (i < j) and shows its product.
// The current pair is marked, and every cell in the same bucket (same product) is shaded.
function PairGrid({ input, current, product }) {
  return <table className="guided-table" aria-label="Pair products grid">
    <thead><tr><th>×</th>{input.map(v => <th key={v}>{v}</th>)}</tr></thead>
    <tbody>{input.map((a, i) => <tr key={a}>
      <th>{a}</th>
      {input.map((b, j) => {
        if (j <= i) return <td key={b} aria-hidden="true">·</td>
        const p = a * b
        const isCurrent = current && current[0] === a && current[1] === b
        const inBucket = product !== undefined && p === product
        return <td key={b}
          data-current={isCurrent ? 'true' : undefined}
          data-match={inBucket ? 'true' : undefined}
          style={inBucket ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 } : undefined}>{p}</td>
      })}
    </tr>)}</tbody>
  </table>
}

function PairList({ run }) {
  const pairs = []
  run.input.forEach((a, i) => run.input.forEach((b, j) => { if (j > i) pairs.push([a, b]) }))
  return <div className="guided-learning__pieces">{pairs.map(([a, b]) => <Chip key={`${a}-${b}`} label={`${a} × ${b} = ${a * b}`} />)}</div>
}

// The product with the most pairs in this run, or undefined when no product repeats.
function largestBucket(run) {
  const counts = run.frames.at(-1).snapshot.counts
  let best
  for (const key of Object.keys(counts)) {
    if (counts[key] > 1 && (best === undefined || counts[key] > counts[best])) best = Number(key)
  }
  return best
}

function EdgeView({ sceneId }) {
  const run = edgeRun(sceneId)
  const counts = run.frames.at(-1).snapshot.counts
  return <>
    <div className="guided-learning__pieces">{run.input.map(v => <Chip key={v} label={`${v}`} />)}</div>
    <BucketTable counts={counts} />
    <output aria-label="Edge result">Ordered tuples: {run.result}</output>
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (id === 'input-output') return <>
    <p>Input: a JSON array of {run.input.length} distinct positive integers.</p>
    <div className="guided-learning__pieces">{run.input.map(v => <Chip key={v} label={`${v}`} />)}</div>
    <output aria-label="Answer">Output: one count of ordered tuples</output>
  </>

  if (id === 'expected-count') return <>
    <p>Each tuple is one ordered choice of four values, so the count can be large.</p>
    <output aria-label="Answer">Ordered tuples for this input: {run.result}</output>
  </>

  if (id === 'distinct-values' || id === 'equal-products' || id === 'unordered-pairs') return <>
    <p>Every unordered pair of positions from the current input, shown as a grid of products:</p>
    <PairGrid input={run.input} />
    <PairList run={run} />
  </>

  if (id === 'eight-orders') return <>
    <p>One matching pair of pairs gives 8 orders:</p>
    <div className="guided-learning__pieces">
      {['(a, b, c, d)', '(b, a, c, d)', '(a, b, d, c)', '(b, a, d, c)', '(c, d, a, b)', '(d, c, a, b)', '(c, d, b, a)', '(d, c, b, a)'].map(t => <Chip key={t} label={t} />)}
    </div>
  </>

  if (id.startsWith('edge-')) return <EdgeView sceneId={id} />

  if (id === 'product-buckets') return <>
    <p>Pairs with the same product share a bucket. Shaded cells show the largest bucket:</p>
    <PairGrid input={run.input} product={largestBucket(run)} />
    <BucketTable counts={run.frames.at(-1).snapshot.counts} current={largestBucket(run)} />
  </>

  if (id === 'choose-two' || id === 'why-eight') return <>
    <PairGrid input={run.input} product={largestBucket(run)} />
    <BucketTable counts={run.frames.at(-1).snapshot.counts} current={largestBucket(run)} />
  </>

  if (id === 'four-loops' || id === 'pair-map' || id === 'sorted-products' || id === 'chosen-pair-map') return <>
    <p>{id === 'chosen-pair-map' ? 'Chosen: the pair map, with 8 added per matching pair of pairs.' : 'Compared in the story text.'}</p>
  </>

  // Implementation scenes: the trace frame from the beat drives the picture.
  const step = beat?.step
  if (step) {
    const counts = step.snapshot?.counts ?? {}
    return <>
      {step.pair && <div className="guided-learning__pieces"><Chip label={`${step.pair[0]} × ${step.pair[1]} = ${step.product}`} current /></div>}
      <PairGrid input={run.input} current={step.pair} product={step.product} />
      <BucketTable counts={counts} current={step.product} />
      <output aria-label="Running total">Running total: {step.snapshot?.answer ?? 0}</output>
    </>
  }
  return <BucketTable counts={run.frames.at(-1).snapshot.counts} />
}
