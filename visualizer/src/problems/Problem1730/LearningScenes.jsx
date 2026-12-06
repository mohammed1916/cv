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

// Implementation beat: the grid with seen cells shaded, queued cells labelled with their distance, and the frame's cell outlined.
function StepState({ step, run }) {
  const [r, c] = step.cell ?? [];
  const seen = new Set(step.snapshot?.seen ?? []);
  const queue = step.snapshot?.queue ?? [];
  const queueDistance = step.snapshot?.queueDistance ?? [];
  const queued = new Map(queue.map(([qr, qc], i) => [`${qr},${qc}`, queueDistance[i]]));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <table aria-label="Search grid" style={{ borderCollapse: 'separate', borderSpacing: 3 }}>
      <tbody>
        {run.input.map((row, rr) => <tr key={rr}>
          {[...row].map((ch, cc) => {
            const key = `${rr},${cc}`;
            const active = step.cell && r === rr && c === cc;
            const inQueue = queued.has(key);
            const isSeen = seen.has(key);
            const background = active ? 'color-mix(in srgb, var(--primary) 28%, transparent)'
              : inQueue ? 'color-mix(in srgb, var(--primary) 12%, transparent)'
              : isSeen ? 'var(--surface)' : cellStyle.background;
            return <td key={cc} data-cell={key} data-queued={inQueue ? 'yes' : 'no'} style={{ ...cellStyle, width: 34, height: 34, border: active ? '2px solid var(--text)' : cellStyle.border, background, opacity: isSeen || ch === '*' || ch === '#' ? 1 : 0.55 }}>
              <span>{ch}</span>
              {inQueue && <sub style={{ fontSize: 9 }}>{`d${queued.get(key)}`}</sub>}
            </td>;
          })}
        </tr>)}
      </tbody>
    </table>
    <small>{`phase ${step.phase}${step.distance !== null && step.distance !== undefined ? ` · distance ${step.distance}` : ''} · queue ${queue.length}`}</small>
    <small>{`Seen cells: ${seen.size}. Shaded cells are in the queue; the outlined cell is the one taken now.`}</small>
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
