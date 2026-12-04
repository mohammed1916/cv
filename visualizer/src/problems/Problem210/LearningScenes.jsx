// Scenes for the guided story. Edge-case scenes use authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_FOR = {
  'prereq-rule': 'chain',
  'edge-single-course': 'single',
  'edge-no-prerequisites': 'isolated',
  'edge-linear-chain': 'chain',
  'edge-several-orders': 'branches',
  'edge-cycle': 'cycle',
  'edge-partial-cycle': 'partial',
};

const orderText = result => (result.length ? `[${result.join(', ')}]` : '[]');

// Shows an authored graph as "pre → course" pairs and the answer the trace produces for it.
function ExampleAnswer({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {example.prerequisites.length
        ? example.prerequisites.map(([course, pre]) => <span key={`${course}-${pre}`} style={chip}>{pre} → {course}</span>)
        : <em>no prerequisite pairs</em>}
    </div>
    <small>{example.numCourses} course{example.numCourses === 1 ? '' : 's'}</small>
    <output aria-label="Answer for this example">{`Answer: ${orderText(result)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function FrameState({ step }) {
  const { queue = [], order = [], indegree = [] } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Queue">
      {queue.length ? queue.map((course, index) => <span key={`q-${course}-${index}`} style={chip}>{course}</span>) : <em>queue empty</em>}
    </div>
    <small>order so far: [{order.join(', ')}]</small>
    <small>unfinished prerequisites: {indegree.map((count, course) => `${course}:${count}`).join('  ')}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a number of courses and a list of [course, pre] pairs. Output: one valid order, or an empty list.</p>
    {run?.input && <ExampleAnswer example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{orderText(run?.result ?? [])}</output>
  </>;
  if (EXAMPLE_FOR[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleAnswer example={edgeExamples[EXAMPLE_FOR[id]]} />
  </>;
  if (beat?.step) return <FrameState step={beat.step} />;
  return <p>{beat?.narration ?? scene.title}</p>;
}
