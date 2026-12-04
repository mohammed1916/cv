// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses,
// or from the authored edge input for that scene.
import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

function Pair({ a, b }) {
  return <div className="guided-learning__pieces" role="img" aria-label={`Strings ${a} and ${b}`}>
    <span className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>a = {a}</span>
    <span className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>b = {b}</span>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const edge = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  const trace = run ?? buildTrace({ a: 'abxcd', b: 'dcyba' })
  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    {edge && <Pair a={edge.input.a} b={edge.input.b} />}
    {scene.id.startsWith('impl-') && <ol>
      {beats.map((beat, k) => <li key={k} style={{ fontFamily: 'monospace' }}>{beat.step?.snapshot?.pass ?? 'Setup'}: pointers {beat.step?.snapshot?.i ?? '-'} and {beat.step?.snapshot?.j ?? '-'}</li>)}
    </ol>}
    {scene.id === 'impl-start' && beats.length === 0 && <p>{trace.frames.length} frames in this run.</p>}
  </>
}
