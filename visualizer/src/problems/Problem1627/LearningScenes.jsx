// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// except edge scenes, which show their own fixed example.
import { buildTrace } from './algorithm'
import { EDGE_SCENES, edgeExamples, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const chip = { minWidth: 34, padding: 8, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }

// One chip per city, labelled with its root in the latest frame. Cities in `highlight` are outlined,
// so the pair a step joins or compares is visible on the same picture.
function Cities({ n, roots, highlight = [], hub }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {Array.from({ length: n }, (_, i) => i + 1).map(city => {
      const hot = highlight.includes(city)
      return <span key={city} data-city={city} data-hot={hot ? 'yes' : undefined} style={{
        ...chip, fontWeight: hot ? 700 : 400, borderColor: hot ? 'var(--primary)' : chip.border,
        boxShadow: city === hub ? '0 0 0 2px var(--primary)' : undefined,
      }}>
        {city}<small style={{ display: 'block', color: 'var(--text-dim)' }}>root {roots[city]}</small>
      </span>
    })}
  </div>
}

// Shows the frame's pair and what happened to it: a join merges two roots, a query compares them.
function PairNote({ frame }) {
  if (!frame?.pair) return null
  const [a, b] = frame.pair
  const roots = frame.roots
  return <p>Pair {a} and {b}: roots {roots[a]} and {roots[b]}{roots[a] === roots[b] ? ', already the same group.' : ', different groups.'}</p>
}

function QueryList({ queries, answers }) {
  return <ul style={{ color: 'var(--text)' }}>
    {queries.map(([a, b], k) => <li key={k}>{a} and {b}: {answers[k] === undefined ? '...' : answers[k] ? 'connected' : 'separate'}</li>)}
  </ul>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const edgeKey = EDGE_SCENES[id]

  if (edgeKey) {
    const input = edgeExamples[edgeKey]
    const edge = buildTrace(input)
    const last = edge.frames.at(-1)
    return <>
      <p>Example: {input.n} cities, threshold {input.threshold}.</p>
      <Cities n={input.n} roots={last.roots} />
      <QueryList queries={input.queries} answers={edge.result} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{run.input.n} cities, threshold {run.input.threshold}, and {run.input.queries.length} queries.</p>
    <QueryList queries={run.input.queries} answers={[]} />
    <p>The output lists one true or false value per query.</p>
  </>

  if (id === 'pair-question') return <>
    <p>Each query asks about one pair. The pairs below are the ones in this run.</p>
    <QueryList queries={run.input.queries} answers={run.result} />
  </>

  if (id === 'rule-shared-divisor') return <>
    <p>A link needs a common divisor greater than the threshold, which is {run.input.threshold} here.</p>
    <p>Divisors from {run.input.threshold + 1} up to {run.input.n} are the ones that may link cities.</p>
  </>

  if (id === 'multiples-hub' || id === 'root-labels' || id === 'shared-factor-reach') return <p>{getLearningSteps({ scene, run })[0].narration}</p>

  if (id === 'pairwise-gcd' || id === 'explicit-graph-bfs' || id === 'query-by-query-search' || id === 'chosen-divisor-multiples') {
    return <p>{getLearningSteps({ scene, run })[0].narration}</p>
  }

  // Implementation scenes: show the city roots after the latest frame of this phase, with the pair it touched outlined.
  const latest = getLearningSteps({ scene, run }).at(-1)?.step ?? run.frames.at(-1)
  const pair = latest.pair ?? []
  return <>
    <Cities n={run.input.n} roots={latest.roots} highlight={pair} hub={id === 'link-multiples' ? pair[0] : undefined} />
    <PairNote frame={latest} />
    <p role="status">{latest.message}</p>
  </>
}
