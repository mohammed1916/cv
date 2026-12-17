// Custom trace for problem 619. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/recordSelectionBatch.js';

const base = definitions[619];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { count: 1 };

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
  const { numbers } = input;
  const src = (activeRow) => ({ label: 'MyNumbers', columns: ['num'], rows: numbers, ...(activeRow === undefined ? {} : { activeRow }) });
  const { frames, emit } = recorder({ sourceRecords: src() });
  emit(base.goal, {}, 'start');
  const counts = new Map();
  const tableOf = (selected) => [...counts].sort((a, b) => b[0] - a[0]).map(([v, c]) => [v, c, c === 1 ? 'single so far' : 'repeated - out', selected === v ? '<- best' : '']);
  const headers = ['Number', 'Count', 'Status', ''];
  for (let i = 0; i < numbers.length; i++) {
    const v = numbers[i].num;
    counts.set(v, (counts.get(v) || 0) + 1);
    emit(counts.get(v) === 1
      ? `${v} appears for the first time. It looks unique, but a later row may still repeat it.`
      : `${v} appears again, so it is now ineligible however large it is.`, {
      sourceRecords: src(i), table: tableOf(), tableHeaders: headers, tableCaption: 'Frequency groups (largest value first)',
      codeStage: 'count', metrics: { value: v, count: counts.get(v) },
    }, 'update');
  }
  let best = null;
  for (const [v, c] of [...counts].sort((a, b) => b[0] - a[0])) {
    if (c === 1 && best === null) best = v;
  }
  emit(best === null
    ? 'Every group has more than one row, so no singleton exists and the answer is a single null row.'
    : `Scan the finished groups from largest down: ${best} is the first count-one value, so it wins.`, {
    sourceRecords: src(), table: tableOf(best), tableHeaders: headers, tableCaption: 'Finished frequency groups (largest value first)',
    metrics: { best }, codeStage: 'count', activeLine: 4,
  }, 'update');
  const result = [{ num: best }];
  finish(frames, result, { resultRecords: { label: 'Result', columns: ['num'], rows: result } });
  return { input, result, frames };
}
