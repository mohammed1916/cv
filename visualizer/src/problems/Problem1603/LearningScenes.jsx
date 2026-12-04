// Scenes for the guided story. Narration comes from learningSteps.js; pictures come from the same trace run.
import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

const NAMES = ['big', 'medium', 'small']

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  return <>
    {beats.map((beat, index) => <div key={index}>
      <p>{beat.narration}</p>
      {beat.step?.snapshot && <p className="guided-learning__pieces">
        {beat.step.snapshot.left.map((count, i) => <span key={i} className="guided-learning__piece">{NAMES[i]}: {count} free</span>)}
      </p>}
    </div>)}
  </>
}
