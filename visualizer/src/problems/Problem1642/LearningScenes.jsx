import { getLearningSteps, EDGE_EXAMPLES, SCENE_TEXT } from './learningSteps.js'

export { getLearningSteps }

// Scene body: the authored text for the scene, plus the example's own result where the scene is about an edge case.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const isEdge = scene.id in EDGE_EXAMPLES
  return <>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {isEdge && run && <p role="status">Example: heights {run.input.heights.join(', ')}, bricks {run.input.bricks}, ladders {run.input.ladders}. Furthest building: {run.result}.</p>}
    {SCENE_TEXT[scene.id] && !beats.length && <p>{SCENE_TEXT[scene.id]}</p>}
  </>
}
