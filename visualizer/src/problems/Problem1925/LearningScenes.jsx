// Scenes for the guided story. Edge scenes show the pair grid for their authored bound; scan scenes show the step.
import { buildTrace } from './algorithm';
import { edgeCaseScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { width: 34, height: 30, textAlign: 'center', border: '1px solid var(--border)' };

// Pairs (a, b) for a bound n. Cells with a hit show c; the outlined cell is the pair under test.
function PairGrid({ n, current, hits = [] }) {
  const hitMap = new Map(hits.map(([a, b, c]) => [`${a},${b}`, c]));
  return <table aria-label={`Pairs for n = ${n}`} style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th>a \ b</th>{Array.from({ length: n }, (_, j) => <th key={j}>{j + 1}</th>)}</tr></thead>
    <tbody>{Array.from({ length: n }, (_, i) => <tr key={i}><th>{i + 1}</th>{Array.from({ length: n }, (_, j) => {
      const a = i + 1, b = j + 1;
      const hit = hitMap.get(`${a},${b}`);
      const isCurrent = current && current.a === a && current.b === b;
      return <td key={j} data-pair={`${a},${b}`} style={{ ...cell, background: hit !== undefined ? 'color-mix(in srgb, var(--success, #16a34a) 30%, var(--surface2))' : 'var(--surface2)', outline: isCurrent ? '2px solid var(--primary)' : 'none' }}>{hit ?? ''}</td>;
    })}</tr>)}</tbody>
  </table>;
}

// The arithmetic of the pair under test, in the same order as the code lines: squares, sum, root, check.
function Arithmetic({ step }) {
  if (!(step.a > 0)) return null
  const ok = step.ok
  return <dl aria-label="Pair arithmetic" style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '2px 12px', margin: 0, fontFamily: 'monospace' }}>
    <dt>a * a</dt><dd>{step.a * step.a}</dd>
    <dt>b * b</dt><dd>{step.b * step.b}</dd>
    <dt>c2 = a * a + b * b</dt><dd>{step.c2}</dd>
    <dt>c = floor(sqrt(c2))</dt><dd>{step.c}</dd>
    <dt>c * c === c2 and c &lt;= n</dt><dd>{step.sq === step.c2 && step.c <= step.bound ? 'yes' : 'no'}</dd>
    <dt>counted</dt><dd>{ok ? 'yes, count +1' : 'no'}</dd>
  </dl>
}

function ScanState({ n, step }) {
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <PairGrid n={n} current={step.a > 0 ? { a: step.a, b: step.b } : null} hits={step.hits} />
    <Arithmetic step={step} />
    <output aria-label="Count so far">Count: {step.count}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if ((id === 'scan' || id === 'done') && beat?.step && run) return <ScanState n={run.input.n} step={beat.step} />;
  if (id === 'expected-answer' && run) return <>
    <p>For the current bound, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'input-output') return <p>Input: one integer n from 1 to 12 in this visualization. Output: the count of ordered pairs.</p>;
  const edge = edgeCaseScenes.find(item => item.id === id);
  if (edge && edge.n !== null) {
    const { hits } = buildTrace({ n: edge.n }).frames.at(-1);
    return <PairGrid n={edge.n} hits={hits} />;
  }
  if (edge) return <p role="note">Out-of-range input: the parser rejects it before the trace starts.</p>;
  return null;
}
