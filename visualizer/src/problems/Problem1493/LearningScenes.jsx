// Scenes for the guided story. Build scenes are drawn from the same trace frames the walkthrough uses.
import { EDGE_EXAMPLES } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps } from './learningSteps.js'

function Cells({ nums, left, right, zeroHighlight }) {
  return <div role="img" aria-label="Binary values with the window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {nums.map((value, i) => {
      const inside = left !== undefined && i >= left && i <= right
      return <div key={i} data-index={i} style={{
        width: 40, textAlign: 'center', fontFamily: 'monospace', padding: '6px 0 2px', boxSizing: 'border-box', color: 'var(--text)',
        background: inside ? (value === 0 && zeroHighlight ? 'color-mix(in srgb, var(--warning) 40%, var(--surface2))' : 'color-mix(in srgb, var(--success) 35%, var(--surface2))') : 'var(--surface)',
        border: `${i === right ? 2 : 1}px solid ${i === right ? 'var(--text)' : 'var(--border)'}`,
        opacity: inside || left === undefined ? 1 : 0.5,
      }}>
        <div>{value}</div>
        <small>{i}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const narration = beat?.narration ?? ''
  const example = beat?.example ?? (EDGE_EXAMPLES[scene.id] ?? null)

  if (example) {
    const answer = buildTrace({ nums: example.nums }).result
    return <>
      <p>{narration}</p>
      <Cells nums={example.nums} zeroHighlight />
      <output aria-label="Answer for this example">Answer for this example: {answer}</output>
    </>
  }

  if (beat?.step) {
    const { left, right, zeros, best } = beat.step.snapshot
    const hasWindow = right >= 0
    return <>
      <p>{narration}</p>
      <Cells nums={run.input.nums} left={hasWindow ? Math.max(left, 0) : undefined} right={Math.max(right, 0)} zeroHighlight />
      {hasWindow && <p>Window [{Math.max(left, 0)}, {Math.max(right, 0)}] holds {zeros} zero{zeros === 1 ? '' : 's'}. Best so far: {best}.</p>}
    </>
  }

  return <p>{narration}</p>
}
