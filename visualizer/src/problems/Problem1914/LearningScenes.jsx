// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples, edgeRun, getLearningSteps } from './learningSteps';
import { parseInput } from './algorithm';
export { getLearningSteps };

const EDGE_KEYS = {
  'edge-smallest-ring': 'smallRing',
  'edge-zero-shift': 'wideZero',
  'edge-full-turn': 'wideFullTurn',
  'edge-large-k': 'wideLarge',
  'edge-non-square': 'wideLarge',
  'edge-nested-rings': 'nested',
  'edge-equal-values': 'equal',
};

// Grid of values. Highlighted cells are the ring being rotated in this step.
function Grid({ grid, active = [], label }) {
  const on = new Set(active.map(([r, c]) => `${r},${c}`));
  return <div aria-label={label} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${grid[0].length}, 44px)`, gap: 4 }}>
    {grid.flatMap((row, r) => row.map((v, c) => <div key={`${r}-${c}`} style={{
      height: 40, display: 'grid', placeItems: 'center', borderRadius: 6, fontWeight: 600, color: 'var(--text)',
      border: on.has(`${r},${c}`) ? '2px solid var(--primary)' : '1px solid var(--border)', background: 'var(--surface2)',
    }}>{v}</div>))}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a grid and k. For this example k = {run.input.k}.</p>
    <Grid grid={run.input.grid} label="Input grid" />
    <p>Output: the same grid after each ring has rotated.</p>
  </>;
  if (id === 'expected-output') return <>
    <p>The expected output for this input:</p>
    <Grid grid={run.result} label="Expected output" />
  </>;
  if (id === 'edge-odd-size-rejected') return <>
    <p role="note">A grid with an odd number of rows has no matching rings, so the input is rejected before the solver runs.</p>
    <output aria-label="Rejected input">{rejectionText()}</output>
  </>;
  if (EDGE_KEYS[id]) {
    const example = edgeExamples[EDGE_KEYS[id]];
    const { result } = edgeRun(EDGE_KEYS[id]);
    return <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <p>Before (k = {example.k}):</p>
      <Grid grid={example.grid} label="Edge input" />
      <p>After:</p>
      <Grid grid={result} label="Edge result" />
    </div>;
  }
  if (beat?.step) return <>
    <p><strong>{beat.step.message}</strong></p>
    <Grid grid={beat.step.grid} active={beat.step.cells} label="Grid after this layer" />
    {beat.step.shift !== null && beat.step.phase === 'layer' && <p>Shift for this ring: <strong>{beat.step.shift}</strong></p>}
  </>;
  return null;
}

function rejectionText() {
  try { parseInput('{"grid":[[1,2,3],[4,5,6],[7,8,9]],"k":1}'); return 'accepted'; } catch (error) { return error.message; }
}
