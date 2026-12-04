// Scenes for the guided story. Edge cases show their authored example; implementation scenes show the trace digits.
import { getLearningSteps } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

export default function LearningScenes({ scene, beat }) {
  return <section aria-label={scene.title} style={{ display: 'grid', gap: 10, justifyItems: 'start' }}>
    <p>{beat?.narration}</p>
    {beat?.example && <output aria-label="Example result" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={chip}>{beat.example.input}</span><span>→</span><span style={chip}>{beat.example.result}</span>
    </output>}
    {beat?.step && <div aria-label="Clock digits" style={{ display: 'flex', gap: 6 }}>
      {beat.step.snapshot.t.map((c, i) => <span key={i} style={chip}>{c}</span>)}
    </div>}
  </section>
}
