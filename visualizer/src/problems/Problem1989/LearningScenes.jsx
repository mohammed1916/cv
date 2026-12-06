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

// Implementation beat: the line with the catcher, its reach window, the scan pointer and the caught runners.
function StepState({ step }) {
  const { caughtAt = [], caught = 0, index = -1, l = -1, r = -1, next = -1, team = [] } = step.snapshot ?? {};
  const cell = (i) => {
    const inWindow = l >= 0 && i >= l && i <= r;
    const isCatcher = i === index;
    const isCaught = caughtAt.includes(i);
    const isNext = i === next;
    const bg = isCaught ? 'var(--primary)' : isCatcher ? 'var(--surface2)' : inWindow ? 'var(--surface2)' : 'var(--surface)';
    return <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
      <small style={{ minHeight: 14 }}>{isCatcher ? 'catcher' : isNext ? 'next' : ''}</small>
      <span aria-label={`Person ${i}`} style={{
        ...chip, minWidth: 46, textAlign: 'center', background: bg,
        color: isCaught ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: isCatcher || isNext ? 700 : 400,
        borderStyle: inWindow ? 'dashed' : 'solid',
      }}>{i}:{team[i] === 1 ? 'it' : 'runner'}</span>
      <small style={{ minHeight: 14 }}>{isCaught ? 'caught' : ''}</small>
    </div>;
  };
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Line of people" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {team.map((_, i) => cell(i))}
    </div>
    <small>catcher {index >= 0 ? index : '-'} · reach {l >= 0 ? `${l} to ${r}` : '-'} · next unused pointer {next >= 0 && next < team.length ? next : 'end'} · caught {caught}</small>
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
