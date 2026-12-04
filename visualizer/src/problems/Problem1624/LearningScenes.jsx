// Scene bodies for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

function LetterStrip({ s, from = -1, to = -1 }) {
  return <div className="guided-learning__pieces" aria-label="Letters">
    {[...s].map((ch, i) => <span key={i} className="guided-learning__piece"
      data-tone={i === from || i === to ? 'match' : i > from && i < to && from >= 0 ? 'between' : undefined}>
      {ch}<small> {i}</small>
    </span>)}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const s = run?.input?.s ?? ''
  const step = beat?.step
  const gap = step?.snapshot?.gap

  if (id.startsWith('impl-')) {
    return <>
      <p role="status">{beat?.narration}</p>
      {step && <LetterStrip s={s} from={gap?.from} to={gap?.to} />}
      {step && <output aria-label="Best gap">{`Best gap so far: ${step.snapshot.best}`}</output>}
    </>
  }
  if (run && ['no-repeat-edge', 'adjacent-endpoints-edge', 'whole-interior-edge'].includes(id)) {
    return <>
      <p>{beat?.narration}</p>
      <LetterStrip s={s} />
    </>
  }
  return <>
    <p>{beat?.narration}</p>
    {run && <LetterStrip s={s} />}
  </>
}
