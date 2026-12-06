// Scenes for the guided story. Edge-case scenes draw their authored grid; implementation scenes draw the trace beat.
import { edgeExamples, EDGE_CASES, getLearningSteps } from './learningSteps';
import { crossingPath } from './algorithm.js';
export { getLearningSteps } from './learningSteps';

// Day strip for the sample grid: each day is marked yes (land still crosses) or no, drawn from the same BFS the solver uses.
function DayStrip({ example, probes = [] }) {
  const { row, col, cells } = edgeExamples[example];
  const days = Array.from({ length: cells.length + 1 }, (_, day) => day);
  return <div aria-label="Day strip" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {days.map(day => {
      const ok = day === 0 ? true : crossingPath(row, col, cells, day).ok;
      const probed = probes.includes(day);
      return <span key={day} style={{
        minWidth: 46, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: probed ? 700 : 400,
        background: ok ? 'color-mix(in srgb, var(--success, #16a34a) 25%, var(--surface2))' : 'color-mix(in srgb, var(--text) 25%, var(--surface2))',
      }}>{`day ${day}: ${ok ? 'yes' : 'no'}`}</span>;
    })}
  </div>
}

// A small board: flooded cells dark, open cells that the search reaches shaded.
function Board({ row, col, water = [], reached = [] }) {
  const flooded = new Set(water.map(([r, c]) => `${r},${c}`));
  const reach = new Set(reached.map(([r, c]) => `${r},${c}`));
  return <div aria-label="Board" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${col}, 34px)`, gap: 3 }}>
    {Array.from({ length: row * col }, (_, k) => {
      const r = Math.floor(k / col) + 1, c = (k % col) + 1;
      const isWater = flooded.has(`${r},${c}`);
      const isReached = reach.has(`${r - 1},${c - 1}`);
      return <div key={k} style={{ height: 34, display: 'grid', placeItems: 'center', borderRadius: 4, border: '1px solid var(--border)', color: 'var(--text)', background: isWater ? 'color-mix(in srgb, var(--text) 45%, var(--surface2))' : isReached ? 'color-mix(in srgb, var(--success, #16a34a) 30%, var(--surface2))' : 'var(--surface2)' }}>{isWater ? 'W' : ''}</div>;
    })}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with row, col and 1-based cells. Output: the last day with a top-to-bottom crossing.</p>
    {run && <Board row={run.input.row} col={run.input.col} water={run.input.cells} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{run.result}</output>}
  </>;
  if (id === 'probe' || id === 'done') {
    const step = beat?.step;
    if (!step) return null;
    if (id === 'done') return <output aria-label="Result">{`Last day with a crossing: ${step.result}`}</output>;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
      <p><strong>{step.message}</strong></p>
      <Board row={run.input.row} col={run.input.col} water={step.water} reached={step.reached} />
      <small>{`Range ${step.lo} to ${step.hi}, probing day ${step.mid}.`}</small>
    </div>;
  }
  const edge = EDGE_CASES.find(item => item.id === id);
  if (edge) return <>
    <p>{edge.text}</p>
    {edge.example && <>
      <Board row={edgeExamples[edge.example].row} col={edgeExamples[edge.example].col} water={edgeExamples[edge.example].cells} />
      <output aria-label="Answer for this example">{`Answer: ${edge.answer}`}</output>
    </>}
  </>;
  if (id === 'monotone') return <>
    <p>{getLearningSteps({ scene, run })[0]?.narration}</p>
    <DayStrip example="middleRow" />
  </>;
  if (id === 'probe-middle') return <>
    <p>{getLearningSteps({ scene, run })[0]?.narration}</p>
    <DayStrip example="middleRow" probes={[2]} />
  </>;
  if (id === 'bfs-check') {
    const { row, col, cells } = edgeExamples.middleRow;
    const { reached } = crossingPath(row, col, cells, 1);
    return <>
      <p>{getLearningSteps({ scene, run })[0]?.narration}</p>
      <Board row={row} col={col} water={cells.slice(0, 1)} reached={reached} />
    </>;
  }
  if (id === 'linear-scan') return <>
    <p>{getLearningSteps({ scene, run })[0]?.narration}</p>
    <DayStrip example="middleRow" probes={[3, 2, 1]} />
  </>;
  if (id === 'gallop-search') return <>
    <p>{getLearningSteps({ scene, run })[0]?.narration}</p>
    <DayStrip example="middleRow" probes={[1, 2, 4]} />
  </>;
  return <p>{getLearningSteps({ scene, run })[0]?.narration}</p>;
}
