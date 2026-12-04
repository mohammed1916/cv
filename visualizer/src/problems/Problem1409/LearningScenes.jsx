// Scenes for the guided story. Each edge case has its own scene; implementation scenes show the trace beat.
import { edgeExamples, simulate } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active) => ({
  fontFamily: 'monospace', padding: '3px 8px', border: active ? '2px solid var(--primary)' : '1px solid var(--border)',
  borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)',
});

// The list after all queries, with the answers, for a fixed example.
function ExampleList({ example }) {
  const { perm, positions } = simulate(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Final list for this example">
      {perm.map((v, i) => <span key={v} style={chip(false)}>{v} <small>pos {i}</small></span>)}
    </div>
    <output aria-label="Answers for this example">{`Answers: [${positions.join(', ')}]`}</output>
  </div>;
}

// The state after one trace operation.
function StepState({ step }) {
  const { perm = [], query = null, position = null } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {query !== null && <small>query {query}{position !== null ? ` at position ${position}` : ''}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Current permutation">
      {perm.map((v, i) => <span key={v} style={chip(v === query)}>{v} <small>pos {i}</small></span>)}
    </div>
  </div>;
}

const EDGE_SCENES = {
  'edge-single-item': ['singleItem', 'Example: the list holds only the value 1, and it is queried once.'],
  'edge-last-value-first': ['lastValueFirst', 'Example: the last value of a four-item list is the first query.'],
  'edge-first-value-first': ['firstValueFirst', 'Example: the value 1 is queried first, then the value 4.'],
  'edge-front-repeat': ['frontRepeat', 'Example: the same value is queried three times in a row.'],
  'edge-shift-changes-later': ['shiftChangesLater', 'Example: a value is queried again after another value moved in front of it.'],
  'edge-two-value-alternation': ['twoValueAlternation', 'Example: two values alternate in a two-item list.'],
  'edge-back-each-time': ['backEachTime', 'Example: a three-item list where each query asks for the value at the back.'],
  'edge-max-size': ['maxSize', 'Example: the largest list, with a query for 12 and then a query for 1.'],
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a size and a list of queries. The output is one zero-based position per query.</p>
    <ExampleList example={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answers are:</p>
    <output aria-label="Expected answer">{`[${run.result.join(', ')}]`}</output>
  </>;
  if (id === 'move-rule' || id === 'position-rule' || id === 'list-state' || id === 'shift-effect' || id === 'why-recent-first') {
    return <ExampleList example={edgeExamples.shiftChangesLater} />;
  }
  if (EDGE_SCENES[id]) {
    const [key, caption] = EDGE_SCENES[id];
    return <>
      <p>{caption}</p>
      <ExampleList example={edgeExamples[key]} />
    </>;
  }
  if (id === 'scan-and-shift' || id === 'linked-list-index' || id === 'fenwick-timestamps') {
    return <p>This approach is compared with the chosen one in the selection step.</p>;
  }
  if (id === 'chosen-strategy') return <>
    <p>The chosen approach keeps the list as a plain array and updates it for each query.</p>
    <output aria-label="Chosen approach result">{`Answers: [${run.result.join(', ')}]`}</output>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
