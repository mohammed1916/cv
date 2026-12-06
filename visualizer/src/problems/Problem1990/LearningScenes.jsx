// Scenes for the guided story. The nine platform x name cells are drawn as a grid; each frame fills it from the trace snapshot.
import { countCells, edgeExamples, sceneText } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const PLATFORM_ROWS = ['Android', 'IOS', 'Web'];
const NAME_COLS = ['Reading', 'Sports', 'Programming'];

const cellStyle = { border: '1px solid var(--border)', borderRadius: 6, padding: '6px 8px', fontFamily: 'monospace', minWidth: 90, textAlign: 'center', background: 'var(--surface)', color: 'var(--text)' };
const hotStyle = { ...cellStyle, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };

// Rows are platforms, columns are experiment names. A cell shows its count, or its matched ids when given.
// matched and counts are indexed in the same order as the trace combos (platform outer, name inner).
function CombinationGrid({ counts, matched, focus }) {
  const cellAt = (platform, name) => {
    const index = PLATFORM_ROWS.indexOf(platform) * NAME_COLS.length + NAME_COLS.indexOf(name);
    return { index, count: counts ? counts[index]?.[2] : undefined, ids: matched ? matched[index] : undefined };
  };
  return <table aria-label="Platform and experiment name grid" style={{ borderCollapse: 'separate', borderSpacing: 4, margin: '8px 0' }}>
    <thead><tr><th /> {NAME_COLS.map(name => <th key={name} style={{ fontWeight: 600 }}>{name}</th>)}</tr></thead>
    <tbody>{PLATFORM_ROWS.map(platform => <tr key={platform}>
      <th style={{ fontWeight: 600, textAlign: 'right' }}>{platform}</th>
      {NAME_COLS.map(name => {
        const { index, count, ids } = cellAt(platform, name);
        const hot = focus === index;
        let value = '?';
        if (count !== undefined) value = `= ${count}`;
        else if (ids) value = ids.length ? `ids ${ids.join(', ')}` : 'no match';
        return <td key={name} style={hot ? hotStyle : cellStyle}>{value}</td>;
      })}
    </tr>)}</tbody>
  </table>;
}

// Counts for the whole grid, as a readable list with zeros included.
function CountSummary({ cells }) {
  const total = cells.reduce((sum, row) => sum + row[2], 0);
  return <output aria-label="Answer for this example">{`${cells.length} rows, total ${total} experiment(s).`}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of [experiment_id, platform, experiment_name] rows, up to 60 rows. Output: one row for each of the nine platform and name combinations, with its count.</p>
    <CombinationGrid counts={countCells(run.input)} />
  </>;
  if (id === 'expected-answer') return <>
    <p>The answer always has nine rows. For the current input:</p>
    <CombinationGrid counts={run.result} />
    <CountSummary cells={run.result} />
  </>;
  if (id === 'edge-empty') return <><p>{sceneText(id)}</p><CombinationGrid counts={countCells(edgeExamples.empty)} /></>;
  if (id === 'edge-single-row') return <><p>{sceneText(id)}</p><CombinationGrid counts={countCells(edgeExamples.single)} /></>;
  if (id === 'edge-same-cell') return <><p>{sceneText(id)}</p><CombinationGrid counts={countCells(edgeExamples.sameCell)} /></>;
  if (id === 'edge-every-combination') return <><p>{sceneText(id)}</p><CombinationGrid counts={countCells(edgeExamples.everyCombo)} /></>;
  if (id === 'edge-one-platform') return <><p>{sceneText(id)}</p><CombinationGrid counts={countCells(edgeExamples.onePlatform)} /></>;
  if (id === 'edge-same-name-two-platforms') return <><p>{sceneText(id)}</p><CombinationGrid counts={countCells(edgeExamples.crossName)} /></>;
  if (id === 'edge-unknown-category' || id === 'edge-duplicate-id') return <p role="note">{sceneText(id)}</p>;
  if (beat?.step) {
    const snap = beat.step.snapshot;
    return <>
      <p><strong>{beat.step.message}</strong></p>
      <CombinationGrid counts={snap.counts.length ? snap.counts : null} matched={snap.matched.length ? snap.matched : null} focus={snap.focus} />
    </>;
  }
  return <p>{sceneText(id)}</p>;
}
