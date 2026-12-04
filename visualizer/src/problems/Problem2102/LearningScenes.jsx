// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from trace frames.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The operations as chips, then the names the gets return.
function OpsExample({ ops }) {
  const { result } = buildTrace({ ops });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {ops.map((op, i) => <span key={i} style={chip}>{op[0] === 'add' ? `add ${op[1]} (${op[2]})` : 'get'}</span>)}
    </div>
    <output aria-label="Answers for this example">{`Returned: ${result.join(', ')}`}</output>
  </div>;
}

// The ranking after this trace step, best first.
function RankingState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ol aria-label="Ranking best to worst" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, justifyContent: 'center' }}>
      {step.items.length ? step.items.map((item, i) => <li key={`${item.name}-${i}`} style={chip}>{i + 1}. {item.name} ({item.score})</li>) : <em>empty ranking</em>}
    </ol>
  </div>;
}

const EXAMPLE_FOR = {
  'edge-single-location': edgeExamples.single,
  'edge-equal-scores': edgeExamples.tieByName,
  'edge-answer-shifts': edgeExamples.answerShifts,
  'edge-max-score': edgeExamples.maxScore,
  'edge-min-score': edgeExamples.minScore,
  'edge-adds-then-queries': edgeExamples.addsThenQueries,
};

const TEXT_VISUAL = {
  'input-output': <p>Input: a list of add and get operations. Output: the names returned by the gets, in order.</p>,
  'ranking-rule': <p>Order: higher score first; equal scores by name, A to Z.</p>,
  'edge-unique-names': <p role="note">A repeated name is rejected by the input check, so the ranking never holds one location twice.</p>,
  'edge-query-without-location': <p role="note">A get with no location at its rank is rejected by the input check.</p>,
  'keep-sorted': <p>The ranking is a list kept in order as locations arrive.</p>,
  'binary-slot': <p>Binary search narrows the slot in about log n comparisons.</p>,
  'query-index': <p>The i-th get reads index i minus one of the sorted list.</p>,
  'sort-per-query': <p>Alternative: sort the whole list again on every get.</p>,
  'heap-pop-restore': <p>Alternative: pop from a heap to the wanted rank, then restore the popped entries.</p>,
  'sorted-insertion': <p>Alternative: keep one sorted list, insert in order, and read by index.</p>,
  'chosen-strategy': <p>Chosen: sorted insertion with a read counter.</p>,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>{TEXT_VISUAL[id]}<OpsExample ops={run.input.ops} /></>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answers are:</p>
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </>;
  if (EXAMPLE_FOR[id]) return <>{TEXT_VISUAL[id] ?? null}<OpsExample ops={EXAMPLE_FOR[id]} /></>;
  if (id === 'ranking-rule') return <>{TEXT_VISUAL[id]}<OpsExample ops={edgeExamples.tieByName} /></>;
  if (['impl-start', 'impl-search', 'impl-insert', 'impl-get', 'impl-done'].includes(id)) {
    if (beat?.step) return <RankingState step={beat.step} />;
    return <p role="status">{beat?.narration ?? ''}</p>;
  }
  if (TEXT_VISUAL[id]) return TEXT_VISUAL[id];
  return null;
}
