// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Chips({ values, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((value, i) => <span key={i} style={chip}>{value}</span>)}
  </div>;
}

// The encoded array and the permutation it decodes to, for a short example.
function ExamplePair({ encoded, run }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>Encoded</small>
    <Chips values={encoded} label="Encoded values" />
    <small>Permutation</small>
    <Chips values={run.result} label="Permutation result" />
  </div>;
}

// Shared cell row: highlights one index, so the state matches the code line being run.
function Cells({ values, at = -1, label, color = 'var(--primary)' }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {values.map((value, i) => <span key={i} style={{
      minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
      border: '1px solid var(--border)', fontWeight: i === at ? 700 : 400,
      background: i === at ? color : 'var(--surface)', color: i === at ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{value}</span>)}
  </div>;
}

// Implementation beat: the encoded array, the permutation built so far, the XOR accumulator and the operation this frame performs.
function StepState({ step, encoded }) {
  const perm = step.snapshot?.perm ?? [];
  // Which encoded cell this frame reads: odd frames read index, chain frames read index - 1.
  const encAt = step.phase === 'odd' ? step.index : step.phase === 'chain' ? step.index - 1 : -1;
  const permAt = step.phase === 'chain' ? step.index : step.phase === 'first' ? 0 : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>Encoded (the cell being read is highlighted)</small>
    <Cells values={encoded} at={encAt} label="Encoded cells" color="var(--primary)" />
    <small>Permutation so far</small>
    <Cells values={perm.length ? perm : ['…']} at={permAt} label="Permutation so far" color="var(--success, #2e7d32)" />
    <small>Accumulator: total {step.total ?? '-'}, odd-position XOR {step.oddXor ?? '-'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'problem-input-output') return <>
    <p>Input: an even-length array of encoded values from 1 to 31. Output: the hidden permutation of 1 to n, where n is the array length plus one.</p>
    <Chips values={run.input} label="Input encoded values" />
  </>;
  if (id === 'problem-expected-answer') return <>
    <p>For the current input, the permutation is:</p>
    <ExamplePair encoded={run.input} run={run} />
  </>;
  if (id === 'edge-shortest') return <>
    <p>Example: the shortest encoded array.</p>
    <ExamplePair encoded={edgeExamples.shortest} run={{ result: [1, 3, 2] }} />
  </>;
  if (id === 'edge-first-one') return <>
    <p>Example: the first value is 1 in the shortest case.</p>
    <ExamplePair encoded={edgeExamples.shortest} run={{ result: [1, 3, 2] }} />
  </>;
  if (id === 'edge-first-largest') return <>
    <p>Example: the first value equals n.</p>
    <ExamplePair encoded={edgeExamples.firstLargest} run={{ result: [3, 1, 2] }} />
  </>;
  if (id === 'edge-zero-odd-xor') return <>
    <p>Example: equal odd-position values cancel, so perm[0] is the total.</p>
    <ExamplePair encoded={edgeExamples.zeroOdd} run={{ result: [1, 2, 3, 4, 5] }} />
  </>;
  if (id === 'edge-descending') return <>
    <p>Example: a decreasing permutation.</p>
    <ExamplePair encoded={edgeExamples.descending} run={{ result: [5, 4, 3, 2, 1] }} />
  </>;
  if (id === 'edge-largest') return <>
    <p>Example: the largest input the visualizer accepts, 18 encoded values for n = 19.</p>
    <Chips values={edgeExamples.largest} label="Largest encoded values" />
  </>;
  if (id === 'edge-even-length') return <p role="note">An odd-length encoded array is rejected by the input check. The answer needs an even number of encoded values.</p>;
  if (id === 'edge-value-range') return <p role="note">Encoded values outside 1 to 31 are rejected by the input check before any step runs.</p>;
  if (beat?.step) return <StepState step={beat.step} encoded={run.input} />;
  if (id.startsWith('intuition-') || id.startsWith('alternatives-') || id.startsWith('selection-')) return <p>{beat?.narration}</p>;
  return null;
}
