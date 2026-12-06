// Guided-learning scenes for Problem 245. Each scene replays one kind of frame from the real trace,
// so the picture always matches the pseudocode line that frame highlights.
import ShortestWordDistanceIiiScene from './ShortestWordDistanceIiiScene';

// Scene id -> frame phase(s) it shows. Ids are matched against the story stages that call getLearningSteps.
const SCENE_PHASES = {
  'start': ['init'],
  'skip-other-words': ['skip'],
  'remember-position': ['mark'],
  'measure-gap': ['pair'],
  'return-best': ['done'],
};

const SCENE_TEXT = {
  'start': 'Before reading any word, both latest positions are -1 and the best gap is infinity.',
  'skip-other-words': 'A word that is neither query word changes nothing, so it is skipped.',
  'remember-position': 'The first occurrence of a query word is only remembered, because there is no partner yet.',
  'measure-gap': 'A query word pairs with the latest partner position and the smaller gap is kept.',
  'return-best': 'Every index has been scanned, so the best gap is returned.',
};

// One beat per frame that matches the scene. Each beat keeps the frame so the visual can show its state.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  return frames.map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.why}`,
    frame,
  }))
}

// Reuses the registered word-strip visual; the beat's frame supplies the state shown.
export default function LearningScenes({ run, beat, scene }) {
  const frame = beat?.frame ?? run.frames.filter(item => (SCENE_PHASES[scene?.id] || []).includes(item.phase)).at(-1) ?? run.frames.at(-1)
  return <ShortestWordDistanceIiiScene run={run} step={frame} />
}
