// Custom trace for problem 618. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/relationalTransformsBatch.js';

const base = definitions[618];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { pivot: 3 };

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

const CONT = ['America', 'Asia', 'Europe'];
export function buildTrace(input) {
  const { student } = input;
  const src = (activeRow) => ({ label: 'Student', columns: ['name', 'continent'], rows: student, ...(activeRow === undefined ? {} : { activeRow }) });
  const { frames, emit } = recorder({ sourceRecords: src() });
  emit(base.goal, {}, 'start');
  const groups = Object.fromEntries(CONT.map(c => [c, []]));
  for (const r of student) groups[r.continent].push(r.name);
  const height = Math.max(...CONT.map(c => groups[c].length));
  const lists = (sorted) => Array.from({ length: height }, (_, i) => CONT.map(c => (sorted ? [...groups[c]].sort() : groups[c])[i] ?? '·'));
  emit('Each continent keeps its own list, in input order for now. The three lists have different lengths.', {
    matrix: lists(false), matrixLabel: 'Names grouped by continent (columns: America, Asia, Europe)', codeStage: 'pivot', activeLine: 1,
  }, 'inspect');
  for (const c of CONT) groups[c].sort();
  const sorted = lists(true);
  emit('Sort every column independently. Alphabetical position inside a continent decides its output row.', {
    matrix: sorted, matrixLabel: 'Sorted names per continent (· means no name at that rank)', codeStage: 'pivot', activeLine: 2,
  }, 'inspect');
  const answer = [], out = Array.from({ length: height }, () => CONT.map(() => '·'));
  const RES = CONT;
  for (let i = 0; i < height; i++) {
    const row = Object.fromEntries(CONT.map(c => [c, groups[c][i] ?? null]));
    answer.push(row);
    out[i] = CONT.map(c => row[c] ?? 'null');
    const missing = CONT.filter(c => row[c] === null);
    emit(missing.length
      ? `Rank ${i + 1} reads row ${i + 1} of every column; ${missing.join(' and ')} ${missing.length > 1 ? 'have' : 'has'} no name here, so null fills the gap without shifting anyone.`
      : `Rank ${i + 1} reads row ${i + 1} of every column to form one output record.`, {
      matrix: sorted, matrixLabel: 'Sorted names per continent (· means no name at that rank)', cell: [i, 0], otherCell: [i, 2],
      outputMatrix: out.map(r => [...r]), outputMatrixLabel: 'Pivoted report so far', outputCell: [i, 0],
      resultRecords: { label: 'Result', columns: RES, rows: [...answer] }, codeStage: 'pivot', metrics: { rank: i + 1, nullColumns: missing.length },
    }, 'update');
  }
  finish(frames, answer, { resultRecords: { label: 'Result', columns: RES, rows: answer } });
  return { input, result: answer, frames };
}
