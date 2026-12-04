// Scenes for the guided story. Edge-case scenes show their fixed input; implementation scenes show the trace state.
export { getLearningSteps } from './learningSteps'

const Chip = ({ label }) => <span className="guided-learning__piece">{label}</span>

export default function LearningScenes({ scene, beat, run }) {
  const { step, edge } = beat ?? {}
  return <>
    <p>{beat?.narration}</p>
    {edge && <div className="guided-learning__pieces" aria-label="Example input">
      {edge.input.map((x, i) => <Chip key={i} label={`${i}: ${x}`} />)}
      <Chip label={`answer ${edge.answer}`} />
    </div>}
    {step?.snapshot && <div className="guided-learning__pieces" aria-label="Prefix XORs">
      {step.snapshot.pre.map((v, i) => <Chip key={i} label={`pre[${i}] = ${v}`} />)}
    </div>}
    {!step && !edge && scene?.id && run && <small>{run.result !== undefined ? `Answer for this input: ${run.result}.` : ''}</small>}
  </>
}
