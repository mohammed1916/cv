// Scenes for the guided story. Edge cases show their authored input, the calls and the returned values.
import { buildTrace, parseInput } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const CHANGE = ['fix', 'unfix', 'flip'];

const EDGE_EXAMPLE = {
  'edge-single-bit': 'single',
  'edge-two-flips': 'twoFlips',
  'edge-repeat-fix': 'repeatFix',
  'edge-unfix-zero': 'unfixEmpty',
  'edge-flip-empty': 'flipEmpty',
  'edge-fix-after-flip': 'fixAfterFlip',
  'edge-tostring-after-flip': 'fixAfterFlip',
  'edge-fresh-queries': 'unfixEmpty',
};

// Runs a small authored example through the same trace the visual uses, and lists each call with its result.
function ExampleTrace({ spec }) {
  const { ops, result } = buildTrace(parseInput(JSON.stringify(spec)));
  const returned = ops.map((op, i) => (CHANGE.includes(op.name) ? null : JSON.stringify(result[i]))).filter(text => text !== null);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>size {spec.size}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Calls">
      {ops.map((op, i) => <span key={i} style={chip}>{op.name}{op.args.length ? `(${op.args[0]})` : '()'}</span>)}
    </div>
    <output aria-label="Returned values">{returned.length ? `Returned: ${returned.join(', ')}` : 'No query calls, so nothing is returned.'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  const { raw = [], flip = 0, ones = 0, size = 0 } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Stored bits">
      {raw.map((bit, i) => <span key={i} style={chip}>[{i}] {bit}</span>)}
    </div>
    <small>flip flag {flip} · logical ones {ones} of {size}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a bitset size and a list of calls as JSON. Output: the values returned by the query calls, in order.</p>
    {run && <ExampleTrace spec={{ size: run.input.size, ops: run.input.ops.map(op => [op.name, ...op.args]) }} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the query results are:</p>
    <output aria-label="Expected answer">{run ? JSON.stringify(run.result.filter((_, i) => !CHANGE.includes(run.input.ops[i].name))) : ''}</output>
  </>;
  if (id === 'logical-rule') return <>
    <p>Each logical bit is the stored bit XOR the flip flag. Flip changes only the flag.</p>
    <ExampleTrace spec={edgeExamples.fixAfterFlip} />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>Example for this edge case:</p>
    <ExampleTrace spec={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
