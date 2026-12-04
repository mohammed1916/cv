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
      <Bars heights={run.input} index={frame.snapshot.index} label="Target heights for this phase" />
      <p role="status">{frame.message}</p>
      <p>Running total: <strong>{frame.snapshot.total}</strong></p>
    </>
  }
  return <>
    <Bars heights={run.input} label="Target heights" />
    <p>Running answer for this input: <strong>{run.result}</strong></p>
  </>
}
