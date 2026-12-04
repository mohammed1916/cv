// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeScenes, TEXT } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cellStyle = (occupied, extra = {}) => ({
  width: 26, height: 26, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid var(--border)', fontFamily: 'monospace', color: 'var(--text)', boxSizing: 'border-box',
  background: occupied ? 'var(--text-dim)' : 'var(--surface2)',
  ...extra,
});

// Small grid: occupied cells are dark, the stamp under review is tinted, covered cells are outlined by tint.
function MiniGrid({ grid, stamp = [], current = null, covered = [] }) {
  const key = ([r, c]) => `${r},${c}`;
  const stampKeys = new Set(stamp.map(key));
  const coveredKeys = new Set(covered.map(key));
  return <div role="img" aria-label="Stamping grid" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${grid[0].length}, 26px)`, gap: 2 }}>
    {grid.map((row, r) => row.map((value, c) => {
      const k = `${r},${c}`;
      const isCurrent = current && current[0] === r && current[1] === c;
      return <span key={k} data-cell={k} style={cellStyle(value === 1, {
        background: stampKeys.has(k) ? 'color-mix(in srgb, var(--primary) 35%, transparent)'
          : coveredKeys.has(k) ? 'color-mix(in srgb, var(--primary) 12%, var(--surface2))' : undefined,
        outline: isCurrent ? '2px solid var(--text)' : undefined,
      })}>{value === 1 ? '#' : ''}</span>;
    }))}
  </div>;
}

function Answer({ value }) {
  return <output aria-label="Answer for this example">{value ? 'Every empty cell is covered → true' : 'An empty cell has no legal stamp → false'}</output>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <MiniGrid grid={step.grid} stamp={step.stamp ?? []} current={step.current} covered={step.covered ?? []} />
    {step.result !== null && step.result !== undefined && <Answer value={step.result} />}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a grid of 0 (empty) and 1 (occupied), with a stamp height and width. Output: true or false.</p>
    {run && <MiniGrid grid={run.input.grid} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <Answer value={run.result} />}
  </>;
  if (id === 'stamp-rule') return <>
    <p>{TEXT['stamp-rule']}</p>
    {run && <MiniGrid grid={run.input.grid} />}
  </>;
  if (edgeScenes[id]) {
    const { input, result } = edgeScenes[id];
    return <>
      <p>{edgeScenes[id].narration}</p>
      <MiniGrid grid={input.grid} />
      <small>stamp {input.stampHeight} by {input.stampWidth}</small>
      <Answer value={result} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'prefix-counts' || id === 'place-stamps' || id === 'check-coverage' || id === 'return-result') {
    return <p role="status">{beat?.narration ?? scene.title}</p>;
  }
  if (TEXT[id]) return <p>{TEXT[id]}</p>;
  return null;
}
