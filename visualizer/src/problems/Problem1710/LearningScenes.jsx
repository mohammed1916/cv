// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm';
import { EDGE_EXAMPLES } from './learningSteps';

export { getLearningSteps } from './learningSteps';

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>;

function BoxTable({ boxTypes }) {
  return <table className="guided-table">
    <thead><tr><th>Type</th><th>Boxes</th><th>Units per box</th></tr></thead>
    <tbody>{boxTypes.map(([count, per], i) => <tr key={i}><td>{i + 1}</td><td>{count}</td><td>{per}</td></tr>)}</tbody>
  </table>;
}

// Each slot is one box. Chips show the units each loaded slot contributes, grouped by type.
function SlotChips({ boxTypes }) {
  return <div className="guided-learning__pieces">{boxTypes.map(([count, per], i) => <div className="guided-learning__piece" key={i}>
    <small>Type {i + 1}</small>{Array.from({ length: count }, (_, k) => <Chip key={k} label={`${per}`} tone={`g${i}`} />)}
  </div>)}</div>;
}

function TraceRow({ sorted, step }) {
  const loaded = step?.snapshot?.loaded ?? [];
  return <div className="guided-learning__pieces">{sorted.map(([count, per], i) => {
    const take = loaded[i] ? loaded[i].take : 0;
    return <Chip key={i} label={`${per} units: ${take} of ${count}`} tone={take ? 'g1' : 'g0'} />;
  })}</div>;
}

function EdgeCase({ id }) {
  const example = EDGE_EXAMPLES[id];
  if (!example) return null;
  const answer = buildTrace(parseInput(example.input)).result;
  return <>
    <p>Example for this case: <strong>{example.label}</strong>.</p>
    <pre><code>{example.input}</code></pre>
    <p role="status">Answer for this input: {answer} units.</p>
  </>;
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null;
  const { boxTypes, truckSize } = run.input;
  const sorted = run.frames[0]?.sorted ?? [];
  const id = scene.id;
  const step = beat?.step;

  if (id === 'input-output') return <><BoxTable boxTypes={boxTypes} /><p>Truck size: {truckSize} boxes. Answer: {run.result} units.</p></>;
  if (id === 'expected-output') return <p>The output is one total: <strong>{run.result}</strong> units.</p>;
  if (id === 'goal') return <p>The truck holds at most {truckSize} boxes. Choose boxes to maximise the units they carry.</p>;
  if (id === 'box-types') return <BoxTable boxTypes={boxTypes} />;
  if (id === 'truck-capacity') return <p>Room on the truck: {truckSize} slots, one per box, whatever the units.</p>;
  if (id.startsWith('edge-')) return <EdgeCase id={id} />;
  if (id === 'slot-value' || id === 'exchange-argument') return <SlotChips boxTypes={boxTypes} />;
  if (id === 'densest-first') return <TraceRow sorted={sorted} step={run.frames[0]} />;
  if (id === 'alt-sort-by-count') return <p>Counter-example input: <code>{'{"boxTypes":[[5,1],[1,10]],"truckSize":1}'}</code></p>;
  if (id === 'chosen-greedy') return <TraceRow sorted={sorted} step={run.frames[0]} />;
  if (id.startsWith('trace-')) return <>
    <TraceRow sorted={sorted} step={step ?? run.frames.at(-1)} />
    <p role="status">{step?.message ?? run.frames.at(-1).message}</p>
  </>;
  return null;
}
