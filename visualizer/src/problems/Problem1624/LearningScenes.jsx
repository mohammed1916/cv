// Scene bodies for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

// The letters of s. The two copies of a repeat are 'match', the letters strictly between them are 'between',
// and the position being read now (at) is bold so the scan position is visible.
function LetterStrip({ s, from = -1, to = -1, at = -1 }) {
  return <div className="guided-learning__pieces" aria-label="Letters">
    {[...s].map((ch, i) => <span key={i} className="guided-learning__piece"
      style={i === at ? { fontWeight: 700, textDecoration: 'underline' } : undefined}
      data-tone={i === from || i === to ? 'match' : i > from && i < to && from >= 0 ? 'between' : undefined}>
      {ch}<small> {i}</small>
    </span>)}
  </div>
}

// The first-sighting map the solver keeps: each letter with the index where it was first stored.
function FirstMap({ first, current }) {
  if (!first?.length) return <small>first map is empty</small>
  return <table aria-label="First sightings">
    <caption>first map (letter to first index)</caption>
    <tbody>{first.map(e => <tr key={e.letter} data-current={e.letter === current ? 'true' : undefined}>
      <th scope="row" style={{ fontFamily: 'monospace' }}>{e.letter}</th>
      <td>{e.index}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const s = run?.input?.s ?? ''
  const step = beat?.step
  const gap = step?.snapshot?.gap

  if (id.startsWith('impl-')) {
    return <>
      <p role="status">{beat?.narration}</p>
      {step && <LetterStrip s={s} from={gap?.from} to={gap?.to} at={step.snapshot.i ?? -1} />}
      {step && <FirstMap first={step.snapshot.first} current={step.snapshot.ch} />}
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
