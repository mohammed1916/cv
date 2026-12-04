import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const tile = { minWidth: 40, padding: '5px 7px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: '#1c1917' }
const LIMIT = 12

function Row({ label, values, highlight = () => null }) {
  const shown = values.slice(0, LIMIT)
  return <div role="img" aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
    {shown.map((v, i) => <div key={i} style={{ ...tile, background: highlight(i) ?? 'transparent' }}>{v}</div>)}
    {values.length > LIMIT && <span style={{ color: 'var(--text-dim)' }}>… {values.length - LIMIT} more</span>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    const answer = edge.answer
    return <>
      <p>Fixed example, n = {edge.input.n}.</p>
      <Row label="Fixed input" values={edge.input.nums} />
      <p>Answer</p>
      <Row label="Fixed answer" values={answer} />
    </>
  }
  const step = beat?.step
  if (step && run) {
    const { snapshot: s } = step
    const n = run.input.n
    return <>
      <p>First half (x)</p>
      <Row label="First half" values={run.input.nums.slice(0, n)} highlight={i => (i === s.xIndex ? '#bbf7d0' : null)} />
      <p>Second half (y)</p>
      <Row label="Second half" values={run.input.nums.slice(n)} highlight={i => (n + i === s.yIndex ? '#fde68a' : null)} />
      <p>Output so far</p>
      <Row label="Output so far" values={s.result} />
    </>
  }
  return null
}
