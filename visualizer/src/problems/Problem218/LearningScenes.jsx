// Guided-story scenes for Problem 218. Every picture is drawn from frames of the same run the walkthrough uses.
import SkylineProblemScene from './SkylineProblemScene';

// Scene id -> the trace phases it shows. Each beat is one trace frame, so the picture and the code line match.
const SCENE_PHASES = {
  'sk-setup': ['init', 'collect'],
  'sk-sort': ['sort'],
  'sk-group': ['group'],
  'sk-apply': ['apply'],
  'sk-read': ['top', 'emit', 'skip'],
  'sk-answer': ['done'],
};

const SCENE_TEXT = {
  'sk-setup': 'Each building becomes two events: a start at its left edge and an end at its right edge. The active heights are tracked in counts, which starts empty.',
  'sk-sort': 'The sweep line moves only forward, so every event is visited in x order.',
  'sk-group': 'All events at the same x are applied before the height is read. This avoids a false key point when one building ends as another starts.',
  'sk-apply': 'A start adds one to the count of its height, and an end subtracts one. A count that reaches 0 is removed from counts.',
  'sk-read': 'The skyline here is the tallest active height, or 0 when none is active. A key point is recorded only when that height differs from the last key point.',
  'sk-answer': 'The sweep has passed every event, so the key points are returned in left-to-right order.',
};

export const SCENE_IDS = Object.keys(SCENE_PHASES);

export function getLearningSteps({ scene, run }) {
  if (!run || !run.frames) return [];
  const phases = SCENE_PHASES[scene.id];
  if (!phases) return [];
  const frames = run.frames.filter(frame => phases.includes(frame.phase));
  return frames.map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.why ?? frame.message ?? ''}`.trim(),
    frame,
  }));
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run || !run.frames) return null;
  const phases = SCENE_PHASES[scene.id] ?? [];
  // Prefer the beat's own frame so the picture matches the narration; otherwise show the last matching frame.
  const frame = beat?.frame ?? [...run.frames].reverse().find(item => phases.includes(item.phase)) ?? run.frames[0];
  return <div className="guided-learning__scene-body" aria-label={`Scene: ${scene.title}`}>
    <SkylineProblemScene run={run} step={frame} />
    <p>{beat?.narration ?? SCENE_TEXT[scene.id]}</p>
  </div>
}
