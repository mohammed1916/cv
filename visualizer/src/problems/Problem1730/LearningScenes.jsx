// Scenes for the guided story. Edge-case scenes show their authored grid; implementation scenes show the trace frame.
import { edgeExamples } from './learningSteps.js';
import { buildTrace, parseInput } from './algorithm.js';
export { getLearningSteps } from './learningSteps.js';

const cellStyle = {
  width: 26, height: 26, display: 'grid', placeItems: 'center', fontFamily: 'monospace',
  border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface2)', color: 'var(--text)',
};

// The grid as a small board. The highlighted cell is the one the current frame is working on.
function GridBoard({ rows, highlight = null }) {
  return <table aria-label="Grid" style={{ borderCollapse: 'separate', borderSpacing: 3 }}>
    <tbody>
      {rows.map((row, r) => <tr key={r}>
        {[...row].map((ch, c) => {
          const active = highlight && highlight[0] === r && highlight[1] === c;
          return <td key={c} data-cell={`${r},${c}`} style={{ ...cellStyle, border: active ? '2px solid var(--text)' : cellStyle.border, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : cellStyle.background }}>{ch}</td>;
        })}
      </tr>)}
    </tbody>
  </table>;
}

function EdgeScene({ id }) {
  const example = edgeExamples.find(item => item.id === id);
  const run = buildTrace(parseInput(example.input));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <GridBoard rows={run.input} />
    <output aria-label="Answer for this grid">{`Answer: ${run.result}`}</output>
  </div>;
}

// Implementation beat: the cell the frame is on, the distance and the queue size.
function StepState({ step, run }) {
  const [r, c] = step.cell ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <GridBoard rows={run.input} highlight={step.cell ? [r, c] : null} />
    <small>{`phase ${step.phase}${step.distance !== null && step.distance !== undefined ? ` · distance ${step.distance}` : ''} · queue ${step.snapshot?.queue?.length ?? 0}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step && run) return <StepState step={beat.step} run={run} />;
  if (id === 'input-output') return <>
    <p>Input: a grid of rows, each row a string of * # O and X. Output: the fewest steps to food, or -1.</p>
    <GridBoard rows={buildTrace(parseInput(edgeExamples[1].input)).input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For this grid, the answer is:</p>
    <output aria-label="Expected answer">{String(buildTrace(parseInput(edgeExamples[1].input)).result)}</output>
  </>;
  if (id === 'grid-cells') return <GridBoard rows={buildTrace(parseInput(edgeExamples[2].input)).input} />;
  if (id === 'four-moves') return <p>Up, down, left and right are the only moves.</p>;
  if (id === 'obstacles') return <p>X cells cannot be entered. Route around them.</p>;
  if (id === 'nearest-food') return <p>Several # cells are allowed. The smallest distance wins.</p>;
  if (id === 'no-food-rule') return <output aria-label="Answer for this grid">{'Answer: -1'}</output>;
  if (id.startsWith('edge-')) return <EdgeScene id={id.slice('edge-'.length)} />;
  if (id === 'chosen-strategy') return <p>Breadth-first search with a plain queue.</p>;
  return null;
}
