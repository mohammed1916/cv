// Guided story scenes for Problem 98. Each scene shows one code line and the frames that run it,
// drawn from the same trace the walkthrough uses (phases and activeLine come from algorithm.js).
import ValidateBSTScene from './ValidateBSTScene';

// Scene id -> the trace phases it covers, in the order the code reaches them.
const SCENE_PHASES = {
  'code-empty': ['empty'],
  'code-check': ['check'],
  'code-fail': ['invalid'],
  'code-left': ['recurse-left'],
  'code-right': ['recurse-right'],
  'code-done': ['done'],
};

const SCENE_CODE = {
  'code-empty': 'IF node is empty THEN RETURN true',
  'code-check': 'IF node.val ≤ low OR node.val ≥ high THEN RETURN false',
  'code-fail': 'RETURN false (bounds broken)',
  'code-left': 'IF check(node.left, low, node.val) is false THEN RETURN false',
  'code-right': 'RETURN check(node.right, node.val, high)',
  'code-done': 'RETURN check(root, -∞, +∞)',
};

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const phases = SCENE_PHASES[scene.id];
  if (!phases) return [];
  const frames = run.frames.filter(frame => phases.includes(frame.phase));
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_CODE[scene.id]}. ${frame.why}`, frame }));
}

export default function LearningScenes({ scene, run }) {
  const steps = getLearningSteps({ scene, run });
  if (!steps.length) return <p>This step does not run for the current input.</p>;
  return <div className="p98-scenes">
    <p><code>{SCENE_CODE[scene.id]}</code></p>
    {steps.map((step, index) => <figure key={index} style={{ margin: '8px 0' }}>
      <ValidateBSTScene run={run} step={step.frame} />
      <figcaption>{step.frame.message}</figcaption>
    </figure>)}
  </div>;
}
