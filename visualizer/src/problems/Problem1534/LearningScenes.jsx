import { buildTrace } from './algorithm'
import { EDGE_INPUTS, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const EDGE_BY_ID = Object.fromEntries(EDGE_INPUTS.map(edge => [edge.id, edge]))

// The values as cells. The chosen i, j, k are outlined and labelled, so the pair checks in the code line up with the picture.
function ValueRow({ arr, i = null, j = null, k = null }) {
  return <div aria-label="Values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((v, idx) => {
      const tags = [i === idx && 'i', j === idx && 'j', k === idx && 'k'].filter(Boolean).join(' ')
      const picked = tags !== ''
      return <div key={idx} style={{
        width: 48, textAlign: 'center', fontFamily: 'monospace', padding: 6, boxSizing: 'border-box',
        border: `${picked ? 2 : 1}px solid ${picked ? 'var(--text)' : 'var(--border)'}`,
        background: picked ? 'var(--surface2)' : 'var(--surface)',
      }}>
        <div>{v}</div>
        <small>{idx}</small>
        <div style={{ fontSize: 11, fontWeight: 700, minHeight: 14 }}>{tags}</div>
      </div>
    })}
  </div>
}

// The three gap checks for the current triple, each against its own limit.
function GapChecks({ snapshot }) {
  const { arr, i, j, k, a, b, c, checks } = snapshot
  if (i === null || i === undefined) return null
  const gaps = [
    { label: `|arr[i] - arr[j]| = |${arr[i]} - ${arr[j]}|`, d: Math.abs(arr[i] - arr[j]), limit: a, ok: checks[0], name: 'a' },
    { label: `|arr[j] - arr[k]| = |${arr[j]} - ${arr[k]}|`, d: Math.abs(arr[j] - arr[k]), limit: b, ok: checks[1], name: 'b' },
    { label: `|arr[i] - arr[k]| = |${arr[i]} - ${arr[k]}|`, d: Math.abs(arr[i] - arr[k]), limit: c, ok: checks[2], name: 'c' },
  ]
  return <ul aria-label="Gap checks" style={{ listStyle: 'none', padding: 0, fontFamily: 'monospace' }}>
    {gaps.map(g => <li key={g.name}>
      {g.label} = {g.d} {g.ok ? '<=' : '>'} {g.name}={g.limit}: <strong>{g.ok ? 'holds' : 'fails'}</strong>
    </li>)}
  </ul>
}

// Shows the board for one trace step, or for the input when the step has no triple.
function StepBoard({ step }) {
  const { snapshot } = step
  return <>
    <ValueRow arr={snapshot.arr} i={snapshot.i} j={snapshot.j} k={snapshot.k} />
    <GapChecks snapshot={snapshot} />
    <p>Good triples so far: <output>{snapshot.count}</output></p>
  </>
}

// Each scene shows its beats. Edge scenes also show their own fixed input, its cells and its count.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const edge = EDGE_BY_ID[scene.id]
  const edgeRun = edge ? buildTrace(edge.input) : null
  return <>
    {edge && <section aria-label="Edge example">
      <p className="guided-learning__piece">
        {edge.label}: values {edge.input.arr.join(', ')}; limits a={edge.input.a}, b={edge.input.b}, c={edge.input.c}; good triples: {edgeRun.result}
      </p>
      <ValueRow arr={edge.input.arr} />
    </section>}
    {beats.map((beat, i) => <div key={i}>
      <p role={beat.step ? 'status' : undefined}>{beat.narration}</p>
      {beat.step && <StepBoard step={beat.step} />}
    </div>)}
  </>
}
