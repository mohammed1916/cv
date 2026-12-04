import { buildTrace } from './algorithm'
import { EDGE_CASES, IMPL_KINDS } from './learningSteps'

export { getLearningSteps } from './learningSteps'

function Names({ label, names }) {
  return <div aria-label={label}>
    <strong>{label}</strong>
    <div className="guided-learning__pieces">{names.map((name, i) => <span className="guided-learning__piece" key={`${i}-${name}`}>{name}</span>)}</div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const narration = beat?.narration ?? scene.title
  const edge = EDGE_CASES.find(item => item.id === scene.id)
  if (edge) {
    const answer = buildTrace({ names: edge.names }).result
    return <>
      <p>{narration}</p>
      <Names label="Requests" names={edge.names} />
      <Names label="Answers" names={answer} />
    </>
  }
  const kind = IMPL_KINDS[scene.id]
  const step = beat?.step
  if (kind && step) {
    const { used, result, candidate, nextSuffix } = step.snapshot
    return <>
      <p role="status">{step.message}</p>
      <Names label="Reserved names" names={used.length ? used : ['none yet']} />
      <Names label="Answers so far" names={result.length ? result : ['none yet']} />
      {candidate && <p>Candidate: {candidate}</p>}
      {nextSuffix.length > 0 && <p>Counters: {nextSuffix.map(([base, k]) => `${base} resumes at ${k}`).join('; ')}</p>}
      <p>{narration}</p>
    </>
  }
  return <p>{narration}</p>
}
