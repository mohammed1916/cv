// Guided-story scenes for Problem 170. Each scene shows one operation from the real trace:
// the add that stores a copy, each distinct stored number the find call tries, the partner test,
// and the pair or miss that ends the call. Every picture reads the frame it is given.
import TwoSumIIIScene from './TwoSumIIIScene';

// Scene id -> trace phases it covers, in the order the code runs them.
const SCENE_PHASES = {
  'empty-counter': ['start'],
  'add-number': ['add'],
  'scan-candidate': ['scan'],
  'check-partner': ['check'],
  'pair-found': ['hit'],
  'no-pair': ['miss'],
  'answers-listed': ['done'],
}

const SCENE_TEXT = {
  'empty-counter': 'The counter starts empty, so there is nothing to pair with yet.',
  'add-number': 'add(number) stores one more copy of the number. Later find calls can use it as a partner.',
  'scan-candidate': 'find(value) takes the next distinct stored number as the first half of a pair.',
  'check-partner': 'The partner is value minus the candidate. It must be stored under a different number, or the candidate must be stored twice.',
  'pair-found': 'A valid pair exists, so find returns true and stops scanning.',
  'no-pair': 'Every distinct stored number was tried and none has a valid partner, so find returns false.',
  'answers-listed': 'All calls are handled. The find answers are listed in call order.',
}

const SCENE_TITLES = {
  'empty-counter': 'Empty counter',
  'add-number': 'Add a number',
  'scan-candidate': 'Next stored number',
  'check-partner': 'Check the partner',
  'pair-found': 'Pair found',
  'no-pair': 'No pair',
  'answers-listed': 'Answers',
}

// Scenes for the guided story. A scene with no matching frame in the current run returns no beats,
// so the story shows only the scene description.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  return frames.map(frame => ({
    title: scene.title ?? SCENE_TITLES[scene.id],
    narration: `${SCENE_TEXT[scene.id]} ${frame.why ?? ''}`.trim(),
    frame,
  }))
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame
  if (frame) return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <TwoSumIIIScene run={run} step={frame} />
    <p role="status">{frame.message}</p>
  </>

  if (!run) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
  return <p>{SCENE_TEXT[scene.id] ?? scene.title} This step does not run for the current input.</p>
}
