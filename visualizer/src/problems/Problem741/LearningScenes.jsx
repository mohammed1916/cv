// Scenes for the guided story. Every picture is drawn from the trace frames of the run.
import MatrixGrid from '../../components/shared/MatrixGrid';
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives';

const TITLES = { start: 'Two walkers at the start', inspect: 'Walkers spread out', update: 'Walkers close in', done: 'Read the corner', step: 'One diagonal step' };

// Steps up to the middle diagonal widen the band of cells; later steps narrow it toward the corner.
function framesForScene(run, id) {
  const n = run.input.length;
  const frames = run.frames;
  if (id === 'start' || id === 'done') return frames.filter(f => f.phase === id);
  if (id === 'step') return frames.filter(f => f.phase === 'step');
  if (id === 'inspect') return frames.filter(f => f.phase === 'step' && f.k <= n - 1);
  if (id === 'update') return frames.filter(f => f.phase === 'step' && f.k > n - 1);
  return frames;
}

export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return [];
  return framesForScene(run, scene?.id).map(frame => ({
    title: scene?.title ?? TITLES[frame.phase] ?? frame.phase,
    narration: narrate(frame, run),
    frame,
  }));
}

const cellName = (r, c) => `(${r}, ${c})`;
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

// Narration written for this project from the frame's own numbers.
function narrate(frame, run) {
  const grid = run.input;
  const n = grid.length;
  if (frame.phase === 'done' && !frame.walkers.length) {
    return 'One of the two corners is a thorn, so neither the outbound nor the return journey can exist. No table is filled and the answer is 0.';
  }
  if (frame.phase === 'start') {
    return `Picture the return journey played backwards: it becomes a second walker that also moves only right or down. Both walkers stand on ${cellName(0, 0)}, which holds ${grid[0][0]}, and a cell they share is counted once. The table's only live entry is row pair (0, 0) with total ${grid[0][0]}.`;
  }
  if (frame.phase === 'done') {
    if (n === 1) return `The grid is a single cell, so both trips start and end on it. It holds ${frame.result}, collected once.`;
    const corner = frame.dp[n - 1][n - 1];
    if (corner === '–') return `After ${frame.k} steps no row pair reaches the bottom-right corner: thorns cut every way through. The floor of 0 applies, so the answer is 0.`;
    return `After ${frame.k} steps both walkers stand on the bottom-right corner, and the entry for row pair (${n - 1}, ${n - 1}) holds ${corner}. That is the best total for an outbound trip plus a return, with no cell counted twice: ${frame.result}.`;
  }
  const k = frame.k;
  const band = [];
  for (let r = Math.max(0, k - n + 1); r <= Math.min(n - 1, k); r++) band.push(cellName(r, k - r));
  const where = k <= n - 1 ? 'The band of reachable cells is still widening.' : 'The band is narrowing toward the corner.';
  const lead = `Step ${k}: each walker has made ${plural(k, 'move')}, so both sit on the diagonal where row + column = ${k} (${band.join(', ')}). ${where}`;
  if (!frame.best) return `${lead} Every row pair here is blocked by a thorn or has no live predecessor, so nothing survives and the corner cannot be reached.`;
  const { r1, c1, r2, c2, total } = frame.best;
  const shared = r1 === r2
    ? `Both walkers share ${cellName(r1, c1)}, so its value is added only once.`
    : `They stand on different cells ${cellName(r1, c1)} and ${cellName(r2, c2)}, so both values are added.`;
  return `${lead} Each pair took the best of up to four earlier pairs (each walker came from above or from the left). ${plural(frame.live, 'pair')} survive; the strongest is rows (${r1}, ${r2}) with total ${total}. ${shared}`;
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? (run?.frames?.length ? framesForScene(run, scene?.id)[0] : null);
  if (!run || !frame) return <p>This step does not run for the current input.</p>;
  const grid = run.input;
  const n = grid.length;
  const thorns = [];
  grid.forEach((row, r) => row.forEach((v, c) => { if (v === -1) thorns.push({ row: r, col: c }); }));
  const k = frame.k;
  const band = [];
  if (frame.walkers.length) for (let r = Math.max(0, k - n + 1); r <= Math.min(n - 1, k); r++) band.push({ row: r, col: k - r });

  let pair = null;
  if (frame.phase === 'step' && frame.best) pair = frame.best;
  else if (frame.phase === 'start') pair = { r1: 0, c1: 0, r2: 0, c2: 0 };
  else if (frame.phase === 'done' && frame.walkers.length && frame.dp[n - 1][n - 1] !== '–') pair = { r1: n - 1, c1: n - 1, r2: n - 1, c2: n - 1 };

  const live = [];
  frame.dp.forEach((row, a) => row.forEach((v, b) => { if (b >= a && v !== '–') live.push({ row: a, column: b }); }));
  const labels = Array.from({ length: n }, (_, i) => `row ${i}`);
  const status = frame.phase === 'done'
    ? `Answer: ${frame.result}`
    : pair && frame.phase === 'step'
      ? `Best pair: walker one at ${cellName(pair.r1, pair.c1)}, walker two at ${cellName(pair.r2, pair.c2)}, total ${pair.total}`
      : frame.phase === 'step' ? 'No live pair on this diagonal' : `Start total: ${grid[0][0]}`;

  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration ?? narrate(frame, run)}</p>
    <MatrixGrid label={`Grid (1 cherry, 0 empty, -1 thorn); highlighted diagonal is step ${k}`} matrix={grid}
      highlightedCells={band} dimmedCells={thorns}
      activeCell={pair ? { row: pair.r1, col: pair.c1 } : null}
      foundCell={pair && (pair.r1 !== pair.r2) ? { row: pair.r2, col: pair.c2 } : null} />
    {frame.walkers.length > 0 && <DPTable title={`Best total for each row pair (walker one row, walker two row) after step ${k}`}
      values={frame.dp} rowLabels={labels} columnLabels={labels}
      activeCell={pair ? { row: pair.r1, column: pair.r2 } : null} relatedCells={live} />}
    <output aria-label="Walkers">{status}</output>
  </div>;
}
