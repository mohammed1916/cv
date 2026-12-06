// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';

export { getLearningSteps };

const SHADE = 'color-mix(in srgb, var(--danger, #dc2626) 22%, transparent)';

function tallies(mat) {
  const rows = mat.map(row => row.reduce((a, b) => a + b, 0));
  const cols = mat[0].map((_, j) => mat.reduce((a, row) => a + row[j], 0));
  return { rows, cols };
}

const foundFrom = special => new Set(special.map(([a, b]) => `${a},${b}`));

// The grid with row and column tallies. Marks: shaded rows or columns, the current cell, found cells, dimmed zeros.
function Grid({ mat, shadeRows = new Set(), shadeCols = new Set(), current = null, found = new Set(), dimZeros = false, sums = null }) {
  const { rows, cols } = sums ?? tallies(mat);
  return <table aria-label="Matrix with tallies" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0' }}>
    <thead><tr><th />{cols.map((c, j) => <th key={j} style={{ background: shadeCols.has(j) ? SHADE : undefined }}>col {j}</th>)}<th>row sum</th></tr></thead>
    <tbody>{mat.map((row, i) => <tr key={i}>
      <th style={{ background: shadeRows.has(i) ? SHADE : undefined }}>row {i}</th>
      {row.map((v, j) => {
        const key = `${i},${j}`;
        const isCurrent = current && current[0] === i && current[1] === j;
        return <td key={j} data-cell={key} style={{
          width: 40, height: 36, textAlign: 'center', color: 'var(--text)',
          border: isCurrent ? '2px solid var(--text)' : '1px solid var(--border)',
          background: found.has(key) ? 'color-mix(in srgb, var(--success) 35%, transparent)' : 'transparent',
          opacity: dimZeros && v === 0 ? 0.4 : 1,
        }}>{v}</td>;
      })}
      <td>{rows[i]}</td>
    </tr>)}
    <tr><th>col sum</th>{cols.map((c, j) => <td key={j} style={{ textAlign: 'center' }}>{c}</td>)}<td /></tr></tbody>
  </table>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  const mat = run.input.mat;
  const { rows, cols } = tallies(mat);
  const foundNow = foundFrom(run.frames.at(-1).snapshot.special);

  // Implementation scenes show the exact frame the walkthrough is on.
  if (beat?.step) {
    // Tallies come from the frame, so the header shows exactly what the check reads for this cell.
    const { i, j, special, rows: frameRows, cols: frameCols } = beat.step.snapshot;
    const checking = i >= 0;
    return <>
      <Grid mat={mat} sums={{ rows: frameRows, cols: frameCols }}
        shadeRows={checking ? new Set([i]) : new Set()} shadeCols={checking ? new Set([j]) : new Set()}
        current={checking ? [i, j] : null} found={foundFrom(special)} />
      {checking && <p style={{ margin: 0 }}>Checking cell ({i}, {j}): row sum {frameRows[i]}, column sum {frameCols[j]}.</p>}
    </>;
  }
  if (id === 'req-row-alone') return <Grid mat={mat} shadeRows={new Set(rows.flatMap((sum, i) => (sum > 1 ? [i] : [])))} found={foundNow} />;
  if (id === 'req-column-alone') return <Grid mat={mat} shadeCols={new Set(cols.flatMap((sum, j) => (sum > 1 ? [j] : [])))} found={foundNow} />;
  if (id === 'req-zero-ignored') return <Grid mat={mat} dimZeros found={foundNow} />;
  if (id.startsWith('edge-')) {
    const example = edgeExamples.find(item => item.sceneId === id);
    const edgeRun = buildTrace(parseInput(example.input));
    return <>
      <p><strong>{example.label}</strong>: result {edgeRun.result}.</p>
      <Grid mat={edgeRun.input.mat} found={foundFrom(edgeRun.frames.at(-1).snapshot.special)} />
    </>;
  }
  return <Grid mat={mat} found={foundNow} />;
}
