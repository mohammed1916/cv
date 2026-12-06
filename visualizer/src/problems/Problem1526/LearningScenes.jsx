// Scenes for the guided story. Every picture is drawn from the same run or edge example the narration uses.
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, IMPLEMENTATION_PHASES } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Column chart of target heights; the highlighted column is the position being handled.
function Bars({ heights, index = null, label }) {
  const max = Math.max(1, ...heights)
  return <div role="img" aria-label={label} style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 130 }}>
    {heights.map((h, i) => <div key={i} data-index={i} style={{ width: 34, textAlign: 'center', fontFamily: 'monospace', fontSize: 13 }}>
      <div style={{ height: `${(h / max) * 96}px`, background: i === index ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)', boxSizing: 'border-box' }} />
      <div>{h}</div>
      <small style={{ color: 'var(--text-dim)' }}>{i}</small>
    </div>)}
  </div>
}

// Layer grid: one column per position, one row per height level (top row = tallest).
// Filled cells are target height already reached. For the current index, the cells
// between the previous height and this height are the new layers that start here.
function LayerGrid({ heights, snapshot }) {
  const max = Math.max(1, ...heights)
  const { index, previous = 0 } = snapshot
  const rows = []
  for (let level = max; level >= 1; level--) rows.push(level)
  return <div role="img" aria-label="Layer grid of increments" style={{ display: 'inline-block' }}>
    {rows.map(level => <div key={level} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <small style={{ width: 22, textAlign: 'right', fontFamily: 'monospace', color: 'var(--text-dim)' }}>{level}</small>
      {heights.map((h, i) => {
        const filled = h >= level
        const isNew = i === index && level > previous && h >= level
        const bg = isNew ? 'var(--primary)' : filled ? 'var(--surface2)' : 'transparent'
        return <div key={i} data-index={i} data-new={isNew ? 'yes' : undefined} style={{ width: 26, height: 14, background: bg, border: '1px solid var(--border)', boxSizing: 'border-box' }} />
      })}
    </div>)}
    <div style={{ display: 'flex', gap: 4, marginLeft: 26 }}>
      {heights.map((h, i) => <small key={i} style={{ width: 26, textAlign: 'center', fontFamily: 'monospace' }}>{i}</small>)}
    </div>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (EDGE_EXAMPLES[id]) {
    const heights = EDGE_EXAMPLES[id]
    return <>
      <Bars heights={heights} label={`Edge example for ${scene.title}`} />
      <p>Answer for this edge example: <strong>{buildTrace(heights).result}</strong></p>
    </>
  }
  if (IMPLEMENTATION_PHASES[id]) {
    const frame = beat?.step
    if (!frame) return <p role="status">This phase does not occur for the current input.</p>
    return <>
      <LayerGrid heights={run.input} snapshot={frame.snapshot} />
      <p role="status">{frame.message}</p>
      <p>Previous height: <strong>{frame.snapshot.previous}</strong>, rise here: <strong>{frame.snapshot.rise ?? 0}</strong>, running total: <strong>{frame.snapshot.total}</strong></p>
    </>
  }
  return <>
    <Bars heights={run.input} label="Target heights" />
    <p>Running answer for this input: <strong>{run.result}</strong></p>
  </>
}
