// Scenes for the guided story. Edge-case scenes use the authored grids; implementation scenes draw from the trace frame.
import { edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const INF = 2147483647;
const label = value => (value === -1 ? 'W' : value === 0 ? 'G' : value === INF ? '∞' : String(value));
const cellStyle = value => ({
  width: 40, height: 36, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700,
  border: '1px solid var(--border)', color: 'var(--text)',
  background: value === -1 ? 'var(--tint-charcoal-bg)' : value === 0 ? 'var(--tint-amber-deep-bg)' : 'var(--surface2)',
});

function GridView({ grid, caption }) {
  return <figure style={{ margin: 0, display: 'grid', gap: 6, justifyItems: 'center' }}>
    {caption && <figcaption><small>{caption}</small></figcaption>}
    <table aria-label={caption ?? 'Grid'} style={{ borderCollapse: 'collapse' }}>
      <tbody>
        {grid.map((row, r) => <tr key={r}>
          {row.map((value, c) => <td key={c} style={cellStyle(value)}>{label(value)}</td>)}
        </tr>)}
      </tbody>
    </table>
  </figure>;
}

// Trace beat: the grid and queue after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <GridView grid={step.rooms} caption="Grid after this step" />
    <div aria-label="Queue" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {step.queue.length === 0 ? <em>queue empty</em> : step.queue.map(([r, c], index) => <span key={`${r}-${c}-${index}`} style={{ fontFamily: 'monospace', padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 4 }}>({r}, {c})</span>)}
    </div>
  </div>;
}

const EXAMPLE_FOR_SCENE = {
  'edge-no-gate': 'noGate',
  'edge-walled-room': 'walled',
  'edge-two-gates': 'twoGates',
  'edge-detour': 'detour',
  'edge-single-column': 'column',
  'edge-no-empty': 'noEmpty',
};

function ExampleAnswer({ name }) {
  const grid = edgeExamples[name];
  const { result } = buildTrace(grid);
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
    <GridView grid={grid} caption="Input" />
    <GridView grid={result} caption="Output" />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Each cell is a wall (W), a gate (G), or an empty room (∞). Rooms are filled with the distance to the nearest gate.</p>
    <GridView grid={run.input} caption="Input grid" />
  </>;
  if (id === 'expected-answer') return <>
    <p>The answer for this input is the filled grid below.</p>
    <GridView grid={run.result} caption="Expected grid" />
  </>;
  if (id === 'distance-rule') return <>
    <p>A move goes up, down, left or right. A room's distance is the number of moves to the nearest gate.</p>
    <ExampleAnswer name="twoGates" />
  </>;
  if (EXAMPLE_FOR_SCENE[id]) return <>
    <p>Example for this edge case.</p>
    <ExampleAnswer name={EXAMPLE_FOR_SCENE[id]} />
  </>;
  if (id === 'edge-gate-order') return <p>Gates can be listed in any order; the distances stay the same.</p>;
  if (id === 'edge-malformed') return <p role="note">A ragged row, an empty grid, or a value other than -1, 0 or 2147483647 is rejected before the trace starts.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
