import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeInput, IMPLEMENTATION_PHASES } from './learningSteps.js'

export { getLearningSteps }

const Cell = ({ value, tone }) => <span className="guided-learning__piece" data-tone={tone}>{value}</span>;

// A row of values, with the XOR link between each neighbouring pair when there is one.
function Chain({ values, links, label }) {
  return <div className="guided-learning__pieces" aria-label={label}>
    {values.map((value, i) => <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {i > 0 && links && <small style={{ color: 'var(--text-dim)' }}>⊕{links[i - 1]}</small>}
      <Cell value={value} tone={i === 0 ? 'first' : 'out'} />
    </span>)}
  </div>;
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
    return <>
      <p role="status">{frame?.message ?? meta.line}</p>
      {frame?.snapshot && <Chain values={frame.snapshot.arr} links={run.input.encoded} label="Array so far" />}
    </>;
  }

  if (id === 'xor-cancel' || id === 'undo-step') return <Chain values={[5, 4, 1]} links={[1, 5]} label="XOR link example" />;
  if (id === 'alt-recompute' || id === 'alt-prefix-xor' || id === 'alt-chain') {
    return <p>Each approach builds the same array. They differ in how much work each value costs.</p>;
  }
  if (id === 'input-output' || id === 'expected-result') return <Chain values={run.result} links={run.input.encoded} label="Answer for this input" />;

  return <Chain values={run.result ?? []} links={run.input.encoded} label="Answer for this input" />;
}
