// Guided-story scenes for Problem 50. Each scene is one code line group; its picture is the
// normal-view PowXNScene drawn from the frame that the scene's beat points at, so the visual
// always matches the line the story is describing.
import PowXNScene from './PowXNScene'

// Scene ids map to the pseudocode lines in algorithm.js `code` (1-based, FUNCTION is line 1).
export const SCENES = [
  { id: 'sign', title: 'Check the sign of n', line: 2, match: frame => frame.activeLine === 2 },
  { id: 'start', title: 'Start result and power', line: [3, 4], match: frame => frame.activeLine === 3 || frame.activeLine === 4 },
  { id: 'loop-check', title: 'Keep reading bits', line: 5, match: frame => frame.activeLine === 5 },
  { id: 'bit-multiply', title: 'Odd bit: multiply in', line: 6, match: frame => frame.activeLine === 6 && frame.bit === 1 },
  { id: 'bit-skip', title: 'Even bit: skip the multiply', line: 6, match: frame => frame.activeLine === 6 && frame.bit === 0 },
  { id: 'square', title: 'Square the power', line: 7, match: frame => frame.activeLine === 7 },
  { id: 'shift', title: 'Drop the bit just read', line: 8, match: frame => frame.activeLine === 8 },
  { id: 'done', title: 'Return the result', line: 9, match: frame => frame.activeLine === 9 },
]

export const learningScenes = SCENES

const SCENE_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

// One step per frame that the scene matches, in run order. The narration is the frame's own
// explanation, so the words describe the actual values of this run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const definition = SCENE_BY_ID[scene.id]
  if (!definition) return []
  return run.frames
    .filter(definition.match)
    .map(frame => ({ title: scene.title ?? definition.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame || !run || !SCENE_BY_ID[scene?.id]) return null
  return <div className="guided-learning__scene-body" aria-label={scene.title ?? SCENE_BY_ID[scene.id].title}>
    <PowXNScene run={run} step={frame} />
    <p>{frame.why}</p>
    {frame.compare && <p>
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {String(frame.compare.right.value)}: {frame.compare.verdict}
    </p>}
  </div>
}
