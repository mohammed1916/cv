import { buildTrace } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const Word = ({ text, tone, hole, current }) => <span className="guided-learning__piece" data-tone={tone}
  style={{ fontFamily: 'monospace', outline: current ? '2px solid var(--text)' : undefined, borderStyle: hole ? 'dashed' : undefined }}>
  {text}<small style={{ marginLeft: 6, color: 'var(--text-dim)' }}>{text === null ? '' : text.length}</small>
</span>

function WordRow({ label, words, marks = {} }) {
  return <div aria-label={label} style={{ display: 'grid', gap: 6 }}>
    <strong>{label}</strong>
    <div className="guided-learning__pieces">
      {words.map((w, i) => <Word key={i} text={w} tone={marks[i]} hole={marks[i] === 'hole'} current={marks[i] === 'compare'} />)}
    </div>
  </div>
}

function EdgeScene({ edge }) {
  const run = buildTrace(edge.input)
  const words = edge.input.split(' ')
  return <>
    <WordRow label="Input words" words={words} />
    <WordRow label="Output" words={run.result.split(' ')} />
  </>
}

function StateRow({ beat }) {
  const snap = beat.step?.snapshot
  if (!snap) return null
  const marks = {}
  snap.order.forEach((w, i) => { if (w === null) marks[i] = 'hole' })
  if (snap.hole !== null) marks[snap.hole] = 'hole'
  if (snap.compare !== null && snap.compare !== undefined) marks[snap.compare] = 'compare'
  return <>
    <WordRow label="Current order" words={snap.order} marks={marks} />
    <p>Picked word: {snap.picked ?? 'none'}{snap.hole !== null ? ` · open place ${snap.hole}` : ''}</p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES.find(e => e.id === id)
  if (edge) return <EdgeScene edge={edge} />

  if (id === 'input-output') return <>
    <WordRow label="Example input" words={run.input.split(' ')} />
    <WordRow label="Example output" words={run.result.split(' ')} />
  </>

  if (id === 'expected-output') return <WordRow label="Answer" words={run.result.split(' ')} />

  if (id === 'why-length-only' || id === 'why-sorted-prefix' || id === 'why-stable-ties') {
    return <WordRow label="Example words, with lengths" words={run.input.split(' ')} />
  }

  if (id === 'alt-selection' || id === 'alt-library-sort' || id === 'alt-length-buckets' || id === 'choice-insertion') {
    const rows = {
      'alt-selection': ['Brute force, repeated minimum', 'About w² / 2 comparisons, always', 'Simple to state, but it never stops early'],
      'alt-library-sort': ['Library stable sort', 'About w log w comparisons', 'Fastest here, but no steps to show'],
      'alt-length-buckets': ['Length buckets', 'About w + 50 operations', 'Fast and stable, but needs one bucket per length'],
      'choice-insertion': ['Insertion sort', 'About w² in the worst case, fewer when partly ordered', 'Stable, simple, and every move can be shown'],
    }[id]
    return <table className="guided-table"><thead><tr><th>Approach</th><th>Cost</th><th>Trade-off</th></tr></thead>
      <tbody><tr>{rows.map((cell, i) => <td key={i}>{cell}</td>)}</tr></tbody></table>
  }

  if (beat?.step) return <StateRow beat={beat} />
  return null
}
