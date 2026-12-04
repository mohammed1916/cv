// Renders one guided beat. The narration text and the sorted values come from learningSteps.js.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

export default function LearningScenes({ beat }) {
  const sorted = beat?.sorted ?? beat?.example?.sorted ?? null
  const arr = beat?.arr ?? beat?.example?.arr ?? null
  return <>
    <p>{beat?.narration}</p>
    {arr && <div className="guided-learning__pieces" aria-label="Input values">
      {arr.map((value, i) => <span className="guided-learning__piece" key={`in-${i}`}>{value}</span>)}
    </div>}
    {sorted && <div className="guided-learning__pieces" aria-label="Sorted values with gaps">
      {sorted.map((value, i) => <span className="guided-learning__piece" key={`s-${i}`} data-tone={i === 0 ? 'start' : undefined}>
        {i === 0 ? value : `${value} (gap ${value - sorted[i - 1]})`}
      </span>)}
    </div>}
  </>
}
