// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import PalindromeListScene from './PalindromeListScene'

// One scene per algorithm phase, in code order. Scene ids match the frame phase names in algorithm.js.
export const SCENE_IDS = ['start', 'middle', 'reverse', 'compare', 'done']

const SCENE_TEXT = {
  start: 'slow and fast both begin on the head. Every later pointer move starts from here.',
  middle: 'slow moves one node and fast moves two nodes on each pass. When fast can no longer step, slow sits at the middle.',
  reverse: 'Each node of the second half is re-pointed at the node before it. prev holds the new head of the reversed half when cur becomes null.',
  compare: 'The first half and the reversed second half are walked together. Each pair of values must match.',
  done: 'The answer is returned: false at the first mismatch, or true once every pair matched.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] ?? '' }]
  return frames.map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[scene.id] ?? ''} ${frame.message} ${frame.why}`.trim(),
    frame,
  }))
}

export default function LearningScenes({ scene, run, step }) {
  const frames = run ? run.frames.filter(frame => frame.phase === scene.id) : []
  const shown = step ?? frames[frames.length - 1]
  if (!shown) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <PalindromeListScene step={shown} />
  </>
}
