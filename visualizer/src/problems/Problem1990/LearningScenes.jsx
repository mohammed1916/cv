// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { countCells, edgeExamples, sceneText } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The nine combination counts, zeros included.
function CellGrid({ cells }) {
  return <ul aria-label="Counts per combination" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {cells.map(([platform, name, count]) => <li key={`${platform}-${name}`} style={chip}>{platform} · {name} = {count}</li>)}
  </ul>;
}

function TotalLine({ cells }) {
  const total = cells.reduce((sum, row) => sum + row[2], 0);
  return <output aria-label="Answer for this example">{`${cells.length} rows, total ${total} experiment(s).`}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of [experiment_id, platform, experiment_name] rows, up to 60 rows. Output: one row for each of the nine platform and name combinations, with its count.</p>
    <CellGrid cells={countCells(run.input)} />
  </>;
  if (id === 'expected-answer') return <>
    <p>The answer always has nine rows. For the current input:</p>
    <CellGrid cells={run.result} />
    <TotalLine cells={run.result} />
  </>;
  if (id === 'edge-empty') return <><p>{sceneText(id)}</p><CellGrid cells={countCells(edgeExamples.empty)} /></>;
  if (id === 'edge-single-row') return <><p>{sceneText(id)}</p><CellGrid cells={countCells(edgeExamples.single)} /></>;
  if (id === 'edge-same-cell') return <><p>{sceneText(id)}</p><CellGrid cells={countCells(edgeExamples.sameCell)} /></>;
  if (id === 'edge-every-combination') return <><p>{sceneText(id)}</p><CellGrid cells={countCells(edgeExamples.everyCombo)} /></>;
  if (id === 'edge-one-platform') return <><p>{sceneText(id)}</p><CellGrid cells={countCells(edgeExamples.onePlatform)} /></>;
  if (id === 'edge-same-name-two-platforms') return <><p>{sceneText(id)}</p><CellGrid cells={countCells(edgeExamples.crossName)} /></>;
  if (id === 'edge-unknown-category' || id === 'edge-duplicate-id') return <p role="note">{sceneText(id)}</p>;
  if (beat?.step) return <>
    <p><strong>{beat.step.message}</strong></p>
    {beat.step.snapshot.counts.length
      ? <CellGrid cells={beat.step.snapshot.counts} />
      : <em>No counts yet: the combinations are still being matched.</em>}
  </>;
  return <p>{sceneText(id)}</p>;
}
