// Custom trace for problem 612. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/recordSelectionBatch.js';

const base = definitions[612];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { pair: 3 };

function recorder(init) {
  const frames = [];
  const emit = (message, state = {}, phase = 'inspect') => {
    const { activeLine, ...rest } = state;
    frames.push(structuredClone({
      sequence: [], index: -1, metrics: {}, ...init, ...rest, message, phase,
      activeLine: activeLine ?? STAGES[rest.codeStage] ?? { start: 1, inspect: 3, update: 4 }[phase],
    }));
  };
  return { frames, emit };
}

function finish(frames, result, extra = {}) {
  frames.push(structuredClone({
    ...frames.at(-1), ...extra, phase: 'done', codeStage: 'return', activeLine: 5,
    message: `Return ${JSON.stringify(result)}. ${base.goal}`, result,
  }));
}

export function buildTrace(input) {
  const { points } = input, n = points.length;
  const src = (activeRow) => ({ label: 'Point2D', columns: ['x', 'y'], rows: points, ...(activeRow === undefined ? {} : { activeRow }) });
  const grid = Array.from({ length: n }, () => Array(n).fill('·'));
  const { frames, emit } = recorder({ sourceRecords: src() });
  const matrixLabel = 'Squared distance grid (row = first point, column = second point; only the upper triangle is ever filled)';
  emit(base.goal, { matrix: grid.map(r => [...r]), matrixLabel }, 'start');
  let best = Infinity, bi = -1, bj = -1;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const dx = points[i].x - points[j].x, dy = points[i].y - points[j].y, d = dx * dx + dy * dy;
    grid[i][j] = d;
    const improved = d < best;
    if (improved) { best = d; bi = i; bj = j; }
    emit(improved
      ? `Points ${i} and ${j} are ${d} apart in squared distance, a new minimum. The square root is postponed.`
      : `Points ${i} and ${j} are ${d} apart in squared distance, no better than ${best}. Each unordered pair is checked once.`,
    {
      sourceRecords: src(i), matrix: grid.map(r => [...r]), matrixLabel, cell: [i, j], otherCell: [bi, bj],
      table: [['dx', dx], ['dy', dy], ['dx² + dy²', d], ['Best pair', `${bi} and ${bj}`], ['Best squared', best]],
      tableHeaders: ['Quantity', 'Value'], tableCaption: 'Current pair against the best pair so far',
      codeStage: 'pair', metrics: { first: i, second: j, squared: d, bestSquared: best },
    }, 'update');
  }
  const shortest = Math.round(Math.sqrt(best) * 100) / 100;
  emit(`Only now take one square root: sqrt(${best}) rounded to two decimals is ${shortest}.`, {
    sourceRecords: src(bi), matrix: grid.map(r => [...r]), matrixLabel, cell: [bi, bj], otherCell: [bi, bj],
    table: [['Best pair', `${bi} and ${bj}`], ['Best squared', best], ['Shortest distance', shortest]], tableHeaders: ['Quantity', 'Value'],
    metrics: { bestSquared: best, shortest }, codeStage: 'pair', activeLine: 4,
  }, 'update');
  const result = [{ shortest }];
  finish(frames, result, { resultRecords: { label: 'Result', columns: ['shortest'], rows: result } });
  return { input, result, frames };
}
