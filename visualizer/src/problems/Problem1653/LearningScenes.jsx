// Scene content for the guided story. Narration lives in learningSteps.js; this file only draws it.
import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

function CharacterRow({ s, marked }) {
  return <div className="guided-learning__pieces" aria-label="Characters">
    {[...s].map((c, i) => <Chip key={i} label={`${i}: ${c}`} tone={marked === i ? 'current' : undefined} />)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (EDGE_EXAMPLES[id]) {
    const { label, s, answer } = EDGE_EXAMPLES[id]
    const traced = buildTrace({ s }).result
    return <>
      <p>{label}: <code>{s}</code></p>
      <CharacterRow s={s} />
      <p role="status">Answer: {traced} deletion{traced === 1 ? '' : 's'}{traced === answer ? '' : ' (check the example)'}</p>
    </>
  }

  if (id.startsWith('phase-')) {
    const phase = { 'phase-start': 'start', 'phase-inspect': 'inspect', 'phase-update': 'update', 'phase-done': 'done' }[id]
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    return <>
      <p>{frames.length} step{frames.length === 1 ? '' : 's'} in this phase.</p>
      <ul>{frames.map((frame, k) => <li key={k}>{frame.message}</li>)}</ul>
    </>
  }

  const beat = getLearningSteps({ scene, run })[0]
  return <>
    {run?.input?.s && <CharacterRow s={run.input.s} />}
    <p>{beat?.narration ?? scene.title}</p>
  </>
}
