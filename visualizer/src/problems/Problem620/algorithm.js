// Custom trace for problem 620. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/recordSelectionBatch.js';

const base = definitions[620];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { filter: 3, sort: 4 };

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

const COLUMNS = ['id', 'movie', 'description', 'rating'];
export function buildTrace(input) {
  const { cinema } = input;
  const src = (activeRow) => ({ label: 'Cinema', columns: COLUMNS, rows: cinema, ...(activeRow === undefined ? {} : { activeRow }) });
  const { frames, emit } = recorder({ sourceRecords: src() });
  emit(base.goal, {}, 'start');
  let kept = [];
  const rr = (rows) => ({ label: 'Retained movies', columns: COLUMNS, rows });
  for (let i = 0; i < cinema.length; i++) {
    const row = cinema[i], odd = row.id % 2 === 1, calm = row.description !== 'boring', keep = odd && calm;
    if (keep) kept.push({ ...row });
    emit(keep ? `Movie ${row.id} passes both tests and is retained with its whole record.`
      : `Movie ${row.id} fails ${!odd ? 'the odd-ID test' : 'the not-boring test'}; its rating ${row.rating} cannot rescue it.`, {
      sourceRecords: src(i),
      table: [['ID is odd', row.id % 2 === 1 ? 'yes' : 'no'], ['Description is not boring', calm ? 'yes' : 'no'], ['Verdict', keep ? 'keep' : 'reject']],
      tableHeaders: ['Predicate', 'Result'], tableCaption: `Both predicates for movie ${row.id}`,
      resultRecords: rr([...kept]), codeStage: 'filter', metrics: { id: row.id, odd, notBoring: calm, keep },
    }, 'update');
  }
  const answer = [...kept].sort((a, b) => b.rating - a.rating);
  emit('Order only the survivors by decreasing rating. Filtering decided membership; rating decides position.', {
    sourceRecords: src(), table: answer.map((r, k) => [k + 1, r.movie, r.rating]), tableHeaders: ['Rank', 'Movie', 'Rating'],
    tableCaption: 'Final order', resultRecords: { label: 'Result', columns: COLUMNS, rows: answer }, codeStage: 'sort',
  }, 'update');
  finish(frames, answer, { resultRecords: { label: 'Result', columns: COLUMNS, rows: answer } });
  return { input, result: answer, frames };
}
