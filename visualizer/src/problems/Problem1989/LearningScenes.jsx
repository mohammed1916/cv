// Scenes for the guided story. Edge-case scenes show an authored example; implementation scenes show the trace state.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A short line of cells: taggers are labelled "it", runners are shown as 0 in plain text.
function LineRow({ team, caught = [] }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Line of people">
    {team.map((value, i) => <span key={i} style={{ ...chip, background: caught.includes(i) ? 'var(--primary)' : chip.background }}>
      {i}:{value === 1 ? 'it' : 'runner'}
    </span>)}
  </div>;
}

function ExampleAnswer({ example }) {
  const { result } = buildTrace(example);
  return <>
    <LineRow team={example.team} />
    <p>Distance {example.dist}. Caught: <output aria-label="Answer for this example">{result}</output></p>
  </>;
}

// Implementation beat: the trace state after this operation.
function StepState({ step }) {
  const { caughtAt = [], caught = 0, index, l, r, team = [] } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <LineRow team={team} caught={caughtAt} />
    <small>catcher {index >= 0 ? index : '-'} · window {l >= 0 ? l : '-'} to {r >= 0 ? r : '-'} · caught {caught}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a team array (1 = tagger, 0 = runner) and a distance. The output is one number: how many runners get caught.</p>
    {run && <LineRow team={run.input.team} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (EDGE_SCENES.has(id)) return <ExampleAnswer example={edgeExamples[EDGE_KEY[id]]} />;
  if (id === 'walkthrough') return <p>Use the walkthrough controls to replay each catch and skip.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}

const EDGE_KEY = {
  'edge-no-tagger': 'noTagger', 'edge-no-runner': 'noRunner', 'edge-single-person': 'single',
  'edge-earlier-unreachable': 'earlierUnreachable', 'edge-exact-reach': 'tightReach',
  'edge-shared-runner': 'sharedRunner', 'edge-one-catch-each': 'sharedRunner', 'edge-tight-distance': 'tightReach',
};
const EDGE_SCENES = new Set(Object.keys(EDGE_KEY));
