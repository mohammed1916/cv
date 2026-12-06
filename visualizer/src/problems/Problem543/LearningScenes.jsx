// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough runs.
import DiameterBinaryTreeScene from './DiameterBinaryTreeScene'

// Which trace phases each story scene covers. A scene with no entry shows every frame.
const SCENE_PHASES = {
  start: ['init'],
  descend: ['call'],
  'left-to-right': ['right'],
  combine: ['combine'],
  'return-depth': ['return'],
  finish: ['done'],
}

// Independently written narration per phase. Each beat adds the frame's own message.
const PHASE_TEXT = {
  init: 'Before any node is visited, the best bend is 0 edges. Nothing has been measured yet.',
  call: 'We enter a node by calling depth on it. An empty child answers 0 straight away, and a real node first asks its left subtree for an answer.',
  right: 'The left answer has come back. The same node now asks its right subtree, because the bend at this node needs both sides.',
  combine: 'Both sides are known, so the path that bends at this node is left plus right edges. The best value keeps the larger of the old and new paths.',
  return: 'The parent only needs one side of the tree, so this node reports its height: one plus the taller of its two sides.',
  done: 'The whole tree has been measured. The best bend seen anywhere is the diameter.',
}

export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  const phases = SCENE_PHASES[scene.id]
  const frames = run.frames.filter(frame => !phases || phases.includes(frame.phase))
  return frames.map(frame => ({
    title: scene.title,
    narration: `${PHASE_TEXT[frame.phase] ?? ''} ${frame.message}`.trim(),
    frame,
    source: run,
  }))
}

export default function DiameterLearningScene({ scene, beat, run }) {
  if (!run) return null
  if (beat?.frame) return <DiameterBinaryTreeScene run={beat.source ?? run} step={beat.frame} />
  return null
}
