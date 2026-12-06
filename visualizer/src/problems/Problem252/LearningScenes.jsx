// Guided-story scenes for Problem 252. Every picture is drawn from the frame of the same run the walkthrough uses.
import MeetingRoomsScene from './MeetingRoomsScene';

// Which frames each scene covers. Unknown scene ids show every frame of the run.
const PHASE_FOR_SCENE = { sort: 'init', init: 'init', compare: 'compare', check: 'compare', conflict: 'conflict', overlap: 'conflict', done: 'done', result: 'done' };

export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return [];
  const phase = PHASE_FOR_SCENE[scene.id];
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : run.frames;
  return frames.map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }));
}

const rowStyle = { fontFamily: 'monospace', fontSize: 13, margin: '6px 0' };

// The pair under comparison, written out as the numbers the code line tests.
function ComparePanel({ compare }) {
  if (!compare) return null;
  return <div aria-label="Comparison" style={rowStyle}>
    <div>{compare.left.label}: <strong>{compare.left.value}</strong></div>
    <div>{compare.right.label}: <strong>{compare.right.value}</strong></div>
    <div>Test: {compare.left.value} {compare.op} {compare.right.value}</div>
    <p style={{ margin: '4px 0', fontFamily: 'inherit' }}>{compare.verdict}</p>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame;
  if (!run) return null;
  if (!frame) return <p>This step does not run for the current input.</p>;
  return <div className="meeting-rooms-learning" data-scene={scene?.id}>
    <MeetingRoomsScene run={run} step={frame} />
    <ComparePanel compare={frame.compare} />
    <p style={{ margin: '6px 0 0', fontSize: 13 }}>{frame.message}</p>
  </div>;
}
