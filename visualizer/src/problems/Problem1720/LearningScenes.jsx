import { buildTrace, parseInput } from './algorithm.js';
import { getLearningSteps, edgeInput, IMPLEMENTATION_PHASES } from './learningSteps.js';

export { getLearningSteps };

const Cell = ({ value, tone }) => <span className="guided-learning__piece" data-tone={tone}>{value}</span>;

// A row of values, with the XOR link between each neighbouring pair when there is one.
// `hot` marks the cell a step just wrote, so the eye lands on the change.
function Chain({ values, links, label, hot = -1 }) {
  return <div className="guided-learning__pieces" aria-label={label}>
    {values.map((value, i) => <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {i > 0 && links && <small style={{ color: 'var(--text-dim)' }}>⊕{links[i - 1]}</small>}
      <Cell value={value} tone={i === hot ? 'current' : i === 0 ? 'first' : 'out'} />
    </span>)}
  </div>;
}

// One XOR link written out: previous value, encoded value, and the new value it produces.
function XorLink({ prev, enc, next }) {
  return <p role="status" style={{ fontFamily: 'monospace' }}>
    arr[i-1] = {prev} ⊕ encoded[i-1] = {enc} → arr[i] = {next}
  </p>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  const edgeRun = edgeInput(id) ? buildTrace(parseInput(edgeInput(id))) : null;

  if (edgeRun) return <>
    <p>Example for this case:</p>
    <Chain values={edgeRun.result} links={edgeRun.input.encoded} label="Edge example output" />
    <small style={{ color: 'var(--text-dim)' }}>Encoded: [{edgeRun.input.encoded.join(', ')}], first {edgeRun.input.first}</small>
  </>;

  if (id.startsWith('impl-')) {
    const frame = beat?.step;
    const meta = IMPLEMENTATION_PHASES[id];
    const arr = frame?.snapshot?.arr;
    // On a step frame, index i is the cell just appended; its operands come from the frame and the encoded list.
    const i = frame && frame.phase === 'step' ? frame.index : -1;
    return <>
      <p role="status">{frame?.message ?? meta.line}</p>
      {i > 0 && arr && <XorLink prev={arr[i - 1]} enc={run.input.encoded[i - 1]} next={arr[i]} />}
      {arr && <Chain values={arr} links={run.input.encoded} label="Array so far" hot={i} />}
    </>;
  }

  if (id === 'xor-cancel' || id === 'undo-step') {
    // Use the first real link of the default run: arr[0], encoded[0], arr[1].
    const run0 = run ?? buildTrace(parseInput(edgeInput('edge-single-pair') ?? '{"encoded":[0],"first":0}'));
    const values = run0.result.slice(0, 2);
    const enc = run0.input.encoded[0];
    return <>
      <Chain values={values} links={[enc]} label="First XOR link of this input" hot={1} />
      <small style={{ color: 'var(--text-dim)' }}>
        {values[0]} ⊕ {enc} = {values[1]}, and {values[1]} ⊕ {enc} = {values[0]}.
      </small>
    </>;
  }

  if (id === 'alt-recompute' || id === 'alt-prefix-xor' || id === 'alt-chain') {
    return <p>Each approach builds the same array. They differ in how much work each value costs.</p>;
  }
  if (id === 'input-output' || id === 'expected-result') return <Chain values={run.result} links={run.input.encoded} label="Answer for this input" />;

  return <Chain values={run.result ?? []} links={run.input.encoded} label="Answer for this input" hot={id === 'impl-done' ? -1 : -1} />;
}
