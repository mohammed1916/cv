// Guided-story scenes for Problem 159. Each scene shows one kind of trace frame, so the picture matches the code line being narrated.
import LongestSubstringScene from './LongestSubstringScene';
import { buildTrace } from './algorithm';

// Scene id -> trace phase. Every scene reads only the frames of its phase.
const SCENE_PHASE = {
  'impl-start': 'start',
  'impl-expand': 'expand',
  'impl-shrink': 'shrink',
  'impl-record': 'record',
  'impl-done': 'done',
};

const SCENE_TEXT = {
  'impl-start': 'Start with an empty window and a best length of zero. Nothing has been read yet, so no letters are counted.',
  'impl-expand': 'Move the right edge onto the next letter and add it to the counts. The window grows by one position.',
  'impl-shrink': 'While the window holds more than two distinct letters, remove the letter at the left edge. The window moves forward until the limit is met.',
  'impl-record': 'The window is valid now. Its length replaces the best only when it is longer than the best so far.',
  'impl-done': 'Every index has been scanned, so the best length is the answer.',
};

// Sample input used only when the real run never reaches a phase, such as shrink on a string with no third letter.
const SAMPLE_INPUT = 'abcb';

// Returns the frames of one phase, in order.
function framesFor(run, phase) {
  return (run?.frames ?? []).filter(frame => frame.phase === phase);
}

// Narration for a scene: one beat per matching frame, so the story steps through the trace.
export function getLearningSteps({ scene, run }) {
  const phase = SCENE_PHASE[scene.id];
  if (!phase || !run) return [];
  return framesFor(run, phase).map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.why}`,
    frame,
  }));
}

function ComparePanel({ compare }) {
  if (!compare) return null;
  return <section aria-label="Comparison" className="lsd-compare">
    <p className="lsd-note">
      {compare.left.label}: <strong>{compare.left.value}</strong> {compare.op} {compare.right.label}: <strong>{compare.right.value}</strong>
    </p>
    <p className="lsd-note">{compare.verdict}</p>
  </section>;
}

export default function LearningScenes({ scene, run, beat }) {
  const phase = SCENE_PHASE[scene.id];
  if (!phase) return null;
  // Prefer the frame the story is narrating; otherwise take the first frame of this phase in the run.
  // Fall back to a sample run when the real run never reaches this phase.
  let frame = beat?.frame ?? framesFor(run, phase)[0];
  let input = run?.input ?? '';
  if (!frame) {
    const sample = buildTrace(SAMPLE_INPUT);
    frame = sample.frames.find(item => item.phase === phase);
    input = SAMPLE_INPUT;
  }
  if (!frame) return null;
  return <div className="lsd-scene">
    <LongestSubstringScene run={{ input }} step={frame} />
    <ComparePanel compare={frame.compare} />
  </div>;
}
