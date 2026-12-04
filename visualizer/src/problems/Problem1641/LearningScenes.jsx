import View from './View'
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Each scene shows its narration. Implementation scenes also draw the table state of their last frame.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const framed = beats.filter(beat => beat.step).at(-1)
  return <div style={{ display: 'grid', gap: 12 }}>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {framed && <View run={run} step={framed.step} />}
  </div>
}
