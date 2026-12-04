import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Shows the target bits for the current run, then the narration for this scene.
export default function LearningScenes({ scene, run }) {
  const bits = typeof run?.input === 'string' ? run.input : ''
  const beats = getLearningSteps({ scene, run })
  return <div style={{ display: 'grid', gap: 10 }}>
    <div role="img" aria-label="Target bits" style={{ display: 'flex', gap: 6 }}>
      {bits.split('').map((bit, i) => <span key={i} style={{ fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)' }}>{bit}</span>)}
    </div>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
  </div>
}
