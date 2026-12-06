import MinimumAbsoluteDifferenceInBSTScene from './MinimumAbsoluteDifferenceInBSTScene';
import { phases } from './algorithm';

// Beats are built from the real trace frames produced by buildTrace(), so every beat shows
// exactly the state the algorithm reached at that step. Narration comes from each frame's own
// `why` text, which is written in this project's words.
const LABELS = Object.fromEntries(phases.map(phase => [phase.id, phase.label]));

export function getLearningSteps({ scene, run } = {}) {
  void scene;
  const frames = Array.isArray(run?.frames) ? run.frames : [];
  return frames.map((frame, index) => ({
    title: `${index + 1}. ${LABELS[frame.phase] ?? frame.phase}`,
    narration: frame.why ?? frame.message ?? '',
    frame,
  }));
}

export default MinimumAbsoluteDifferenceInBSTScene;
