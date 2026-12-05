// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, bestTotal } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_FOR_SCENE = {
  'edge-single-shelf': 'single',
  'edge-zero-shelf': 'zeroShelf',
  'edge-equal-caps': 'equalCaps',
  'edge-rising-caps': 'risingCaps',
  'edge-descending-caps': 'descendingCaps',
  'edge-low-shelf': 'lowShelf',
};

// Shelves as a row of supplies, with the best total for that row.
function ShelfRow({ books, label }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {books.map((count, i) => <span key={i} style={chip}>shelf {i}: {count}</span>)}
    </div>
    <output aria-label="Best total for these shelves">{`Best total: ${bestTotal(books)} books`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function TraceState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.taken && <div aria-label="Books taken" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {step.taken.map((count, i) => count === null ? null : <span key={i} style={chip}>shelf {i}: {count}</span>)}
    </div>}
    <small>{`section total ${step.sum} · best so far ${step.best}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <TraceState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a books list with one entry per shelf. Output: the largest total number of books you can take.</p>
    {run && <ShelfRow books={run.input.books} label="Current shelves" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current shelves, the answer is:</p>
    <output aria-label="Expected answer">{`${run ? run.result : bestTotal([])} books`}</output>
  </>;
  if (id === 'edge-all-zero') return <>
    <p>Example: every shelf is empty, so no positive count exists.</p>
    <output aria-label="Best total for these shelves">Best total: 0 books</output>
  </>;
  if (id === 'edge-full-length') return <>
    <p>The longest allowed list has twelve shelves. Each ending shelf is still checked, so the walk covers every candidate.</p>
    {run && <ShelfRow books={run.input.books} label="Current shelves" />}
  </>;
  if (EXAMPLE_FOR_SCENE[id]) return <>
    <p>Example: the shelves below show this edge case in isolation.</p>
    <ShelfRow books={edgeExamples[EXAMPLE_FOR_SCENE[id]]} label="Edge-case shelves" />
  </>;
  if (run && ['take-cap-at-end', 'step-down-left', 'stop-at-zero', 'chosen-strategy'].includes(id)) return <>
    <ShelfRow books={run.input.books} label="Current shelves" />
  </>;
  return null;
}
