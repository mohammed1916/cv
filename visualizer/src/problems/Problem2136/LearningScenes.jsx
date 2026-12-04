// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from trace beats.
import { edgeExamples, exampleSchedule, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A small schedule table for an example input, with its answer.
function ExampleSchedule({ input, label }) {
  const { rows, result } = exampleSchedule(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <table aria-label={label}>
      <thead><tr><th>seed</th><th>plant</th><th>grow</th><th>planted day</th><th>blooms</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.seed}><td>{row.seed}</td><td>{row.plant}</td><td>{row.grow}</td><td>{row.planted}</td><td>{row.blooms}</td></tr>)}</tbody>
    </table>
    <output aria-label="Answer for this example">{`Earliest full bloom: ${result} days`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const rows = step.rows ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Planted seeds">
      {rows.length ? rows.map(row => <span key={row.seed} style={chip}>{`seed ${row.seed}: finish ${row.planted}, bloom ${row.blooms}`}</span>) : <em>no seed planted yet</em>}
    </div>
    <small>{`Latest bloom so far: ${step.best}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: two arrays, plant time and growth time for each seed. Output: the earliest day every seed has bloomed.</p>
    <ExampleSchedule input={edgeExamples.equalGrowth} label="Input example" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`${run?.result ?? 0} days`}</output>
  </>;
  if (id === 'planting-rule') return <>
    <p>Planting takes one seed at a time. Growth overlaps with later planting.</p>
    <ExampleSchedule input={run?.input ?? edgeExamples.shortPlantLongGrow} label="Planting rule example" />
  </>;
  if (id === 'edge-single-seed') return <>
    <p>Example: one seed planted for one day and grown for one day blooms on day two.</p>
    <ExampleSchedule input={edgeExamples.single} label="Single seed example" />
  </>;
  if (id === 'edge-equal-growth') return <>
    <p>Example: every seed grows for three days, so the last planted seed sets the answer.</p>
    <ExampleSchedule input={edgeExamples.equalGrowth} label="Equal growth example" />
  </>;
  if (id === 'edge-short-plant') return <>
    <p>Example: the second seed plants in one day but grows for eight days, so it goes first.</p>
    <ExampleSchedule input={edgeExamples.shortPlantLongGrow} label="Short planting example" />
  </>;
  if (id === 'edge-growth-outlasts') return <>
    <p>Example: the first seed grows for ten days, far longer than the other seed's planting.</p>
    <ExampleSchedule input={edgeExamples.growthOutlasts} label="Long growth example" />
  </>;
  if (id === 'edge-tie-finish') return <>
    <p>Example: both seeds bloom on the same day, so that day is the answer.</p>
    <ExampleSchedule input={edgeExamples.tieFinish} label="Tie example" />
  </>;
  if (id === 'edge-identical-seeds') return <>
    <p>Example: three identical seeds plant one after another, and the last one sets the answer.</p>
    <ExampleSchedule input={edgeExamples.identical} label="Identical seeds example" />
  </>;
  if (id === 'edge-long-plant-last') return <>
    <p>Example: the first seed takes nine days to plant but only one to grow, so it is planted last.</p>
    <ExampleSchedule input={edgeExamples.shortPlantLongGrow} label="Long planting example" />
  </>;
  if (id === 'edge-input-limits') return <p role="note">The arrays must be the same length, and every value is a whole number from one to fifty.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
