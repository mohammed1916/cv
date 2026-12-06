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

// Grid of values. Highlighted cells are the ring being rotated; `order` labels each ring cell with its ring position.
function Grid({ grid, active = [], label, order = null }) {
  const pos = new Map(active.map(([r, c], j) => [`${r},${c}`, j]));
  const on = new Set(pos.keys());
  return <div aria-label={label} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${grid[0].length}, 44px)`, gap: 4 }}>
    {grid.flatMap((row, r) => row.map((v, c) => <div key={`${r}-${c}`} style={{
      height: 40, display: 'grid', placeItems: 'center', borderRadius: 6, fontWeight: 600, color: 'var(--text)', position: 'relative',
      border: on.has(`${r},${c}`) ? '2px solid var(--primary)' : '1px solid var(--border)', background: on.has(`${r},${c}`) ? 'var(--surface)' : 'var(--surface2)',
    }}>{v}{order && on.has(`${r},${c}`) && <small style={{ position: 'absolute', top: 1, right: 4, fontSize: 10, color: 'var(--text)' }}>{pos.get(`${r},${c}`)}</small>}</div>))}
  </div>;
}

// Ring transfer table: ring position j holds `before` value, which moves to position (j + shift) mod L.
function RingMoves({ step, before }) {
  const L = step.cells.length;
  const values = step.cells.map(([r, c]) => before[r][c]);
  return <table aria-label="Ring moves" style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th style={{ padding: '2px 8px' }}>Ring position</th><th style={{ padding: '2px 8px' }}>Value</th><th style={{ padding: '2px 8px' }}>Moves to</th></tr></thead>
    <tbody>{values.map((v, j) => <tr key={j}>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{j}</td>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{v}</td>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{(j + step.shift) % L}</td>
    </tr>)}</tbody>
  </table>;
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
  if (beat?.step && beat.step.phase === 'layer') {
    // The grid before this layer is the previous frame's grid, or the input for the first layer.
    const frames = run.frames.filter(f => f.phase === 'layer');
    const index = frames.indexOf(beat.step);
    const before = index > 0 ? frames[index - 1].grid : run.input.grid;
    return <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <p><strong>{beat.step.message}</strong></p>
      <p>Ring cells, in ring order, are numbered from the top-left corner. Shift: {run.input.k} modulo {beat.step.cells.length} = <strong>{beat.step.shift}</strong>.</p>
      <Grid grid={before} active={beat.step.cells} label="Grid before this layer" order />
      <RingMoves step={beat.step} before={before} />
      <p>Grid after this layer:</p>
      <Grid grid={beat.step.grid} active={beat.step.cells} label="Grid after this layer" />
    </div>;
  }
  if (beat?.step) return <>
    <p><strong>{beat.step.message}</strong></p>
    <Grid grid={beat.step.grid} label="Final grid" />
  </>;
  return null;
}

function rejectionText() {
  try { parseInput('{"grid":[[1,2,3],[4,5,6],[7,8,9]],"k":1}'); return 'accepted'; } catch (error) { return error.message; }
}
