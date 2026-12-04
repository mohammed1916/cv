import { buildTrace } from './algorithm'
import { EDGE_INPUTS, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const EDGE_BY_ID = Object.fromEntries(EDGE_INPUTS.map(edge => [edge.id, edge]))

// Each scene shows its beats. Edge scenes also show their own fixed input and its count.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const edge = EDGE_BY_ID[scene.id]
  const edgeRun = edge ? buildTrace(edge.input) : null
  return <>
    {edge && <p className="guided-learning__piece">
      {edge.label}: values {edge.input.arr.join(', ')}; limits a={edge.input.a}, b={edge.input.b}, c={edge.input.c}; good triples: {edgeRun.result}
    </p>}
    {beats.map((beat, i) => <p key={i} role={beat.step ? 'status' : undefined}>{beat.narration}</p>)}
  </>
}
