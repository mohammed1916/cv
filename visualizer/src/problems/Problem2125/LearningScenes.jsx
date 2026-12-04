// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from trace frames.
import { edgeExamples, answerOf } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const cell = on => ({ ...chip, minWidth: 24, textAlign: 'center', background: on ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)' });

// The bank as a grid: device cells are highlighted, and each row names its device count.
function BankView({ bank }) {
  return <div aria-label="Bank rows" style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    {bank.map((row, index) => <div key={index} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      {[...row].map((ch, col) => <span key={col} style={cell(ch === '1')}>{ch}</span>)}
      <small style={{ marginLeft: 8 }}>row {index}: {[...row].filter(ch => ch === '1').length} devices</small>
    </div>)}
  </div>;
}

function ExampleAnswer({ bank }) {
  const result = answerOf(bank);
  return <output aria-label="Answer for this example">{`Beams in this bank: ${result}`}</output>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const rows = step.rows ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Rows so far">
      {rows.length ? rows.map(row => <span key={row.row} style={chip}>row {row.row}: {row.devices} devices, {row.beams} beams</span>) : <em>no rows read yet</em>}
    </div>
    <small>Total beams so far: {step.total}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>A bank is a list of binary strings. Here is an example bank with devices marked as 1:</p>
    <BankView bank={run?.input?.bank ?? edgeExamples.manyDevices} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current bank, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : answerOf(edgeExamples.manyDevices)}</output>
  </>;
  if (id === 'beam-rule') return <>
    <p>Rows without devices are skipped. Adjacent nonempty rows with a and b devices give a times b beams.</p>
    <BankView bank={edgeExamples.manyDevices} />
    <ExampleAnswer bank={edgeExamples.manyDevices} />
  </>;
  if (id === 'edge-single-nonempty-row') return <>
    <p>A single device has no partner row, so no beam forms.</p>
    <BankView bank={edgeExamples.singleCell} />
    <ExampleAnswer bank={edgeExamples.singleCell} />
  </>;
  if (id === 'edge-no-devices') return <>
    <p>With no devices, there is nothing to connect.</p>
    <BankView bank={edgeExamples.noDevices} />
    <ExampleAnswer bank={edgeExamples.noDevices} />
  </>;
  if (id === 'edge-gap-crossing') return <>
    <p>The empty middle row does not block the beam between the outer rows.</p>
    <BankView bank={edgeExamples.gapCrossing} />
    <ExampleAnswer bank={edgeExamples.gapCrossing} />
  </>;
  if (id === 'edge-empty-first-row') return <>
    <p>An empty first row is skipped, and the chain starts at the first nonempty row.</p>
    <BankView bank={edgeExamples.emptyEnds} />
    <ExampleAnswer bank={edgeExamples.emptyEnds} />
  </>;
  if (id === 'edge-empty-last-row') return <>
    <p>An empty last row is skipped, and the chain ends at the last nonempty row.</p>
    <BankView bank={edgeExamples.emptyEnds} />
    <ExampleAnswer bank={edgeExamples.emptyEnds} />
  </>;
  if (id === 'edge-adjacent-nonempty-rows') return <>
    <p>Two nonempty rows next to each other pair up directly.</p>
    <BankView bank={edgeExamples.twoRows} />
    <ExampleAnswer bank={edgeExamples.twoRows} />
  </>;
  if (id === 'edge-many-devices') return <>
    <p>Several devices in a row multiply the beams with each device in the next nonempty row.</p>
    <BankView bank={edgeExamples.manyDevices} />
    <ExampleAnswer bank={edgeExamples.manyDevices} />
  </>;
  if (id === 'edge-equal-counts-across-gap') return <>
    <p>Equal counts across an empty row still form a beam, because the empty row is skipped.</p>
    <BankView bank={edgeExamples.gapCrossing} />
    <ExampleAnswer bank={edgeExamples.gapCrossing} />
  </>;
  if (['nonempty-chain', 'empty-rows-skipped', 'product-per-pair', 'all-row-pairs', 'device-scan', 'stored-list'].includes(id)) return <>
    <BankView bank={edgeExamples.manyDevices} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>One remembered count, one pass. Each nonempty row adds previous times devices, then becomes the new previous count.</p>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
