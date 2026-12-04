// Scenes for the guided story. Narration comes from learningSteps.js; pictures come from the same trace.
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

export default function LearningScenes({ scene, run, beat }) {
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration ?? ''
  const snapshot = beat?.step?.snapshot
  if (snapshot) {
    return <>
      <p>{narration}</p>
      <div aria-label="Current string" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {snapshot.chars.map((ch, k) => <span key={k} className="guided-learning__piece" data-current={k === snapshot.index || undefined}
          style={{ fontFamily: 'monospace', outline: k === snapshot.index ? '2px solid var(--text)' : 'none' }}>{ch}</span>)}
      </div>
    </>
  }
  const input = EDGE_EXAMPLES[scene.id]
  return <>
    <p>{narration}</p>
    {input !== undefined && <p>Example: <code>{input}</code> gives <code>{buildTrace(input).result}</code>.</p>}
  </>
}
