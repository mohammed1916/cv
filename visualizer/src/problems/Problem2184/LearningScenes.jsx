// Scenes for the guided story. Edge-case scenes show an authored example and its buildTrace answer.
import { buildTrace } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_SCENES = {
  'edge-full-width-brick': 'fullWidth',
  'edge-single-row': 'singleRow',
  'edge-no-exact-fit': 'noFit',
  'edge-reused-brick': 'reusedBrick',
  'edge-self-clash': 'selfClash',
  'edge-alternating-rows': 'alternating',
};

// The state a step leaves behind: its message plus the layouts and counts it has at that point.
function StepState({ step }) {
  const layouts = step.layouts ?? [];
  const dp = step.dp ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Row layouts">
      {layouts.length ? layouts.map((row, j) => <span key={j} style={chip}>{row.join('+')}{dp[j] !== undefined ? ` → ${dp[j]}` : ''}</span>) : <em>no layouts</em>}
    </div>
  </div>;
}

function ExampleAnswer({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <small>height {example.height}, width {example.width}, bricks {example.bricks.join(', ')}</small>
    <output aria-label="Answer for this example">{`Ways: ${result}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: height, width and a list of brick widths. Output: the number of sturdy walls.</p>
    {run?.input && <small>height {run.input.height}, width {run.input.width}, bricks {run.input.bricks.join(', ')}</small>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `Ways: ${run.result}` : 'Not computed yet'}</output>
  </>;
  if (EXAMPLE_SCENES[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleAnswer example={edgeExamples[EXAMPLE_SCENES[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
