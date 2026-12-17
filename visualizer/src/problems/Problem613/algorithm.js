// Custom trace for problem 613. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/recordSelectionBatch.js';

const base = definitions[613];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { gap: 4 };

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
  const raw = input.points.map(p => p.x);
  const { frames, emit } = recorder({});
  emit(base.goal, { sequence: raw }, 'start');
  const ordered = [...raw].sort((a, b) => a - b);
  emit('Sort the coordinates first: the closest pair must then be neighbors, because any point between a wider pair gives a gap no larger.', {
    sequence: ordered, output: [], codeStage: 'gap', activeLine: 1,
  }, 'inspect');
  let best = Infinity, bestAt = -1;
  const gaps = [], marks = {};
  for (let i = 1; i < ordered.length; i++) {
    const gap = ordered[i] - ordered[i - 1];
    gaps.push(gap);
    const improved = gap < best;
    if (improved) { if (bestAt > 0) { delete marks[bestAt - 1]; delete marks[bestAt]; } best = gap; bestAt = i; marks[i - 1] = 'best'; marks[i] = 'best'; }
    emit(improved
      ? `Gap ${ordered[i]} - ${ordered[i - 1]} = ${gap} beats the previous minimum, so this neighboring pair becomes the best.`
      : `Gap ${gap} does not beat ${best}. Only neighboring sorted values need comparing.`, {
      sequence: ordered, index: i, window: [i - 1, i], marks: { ...marks }, output: [...gaps], outputIndex: gaps.length - 1,
      codeStage: 'gap', metrics: { left: ordered[i - 1], right: ordered[i], gap, best },
    }, 'update');
  }
  const result = [{ shortest: best }];
  finish(frames, result, { resultRecords: { label: 'Result', columns: ['shortest'], rows: result }, marks: { ...marks } });
  return { input, result, frames };
}
