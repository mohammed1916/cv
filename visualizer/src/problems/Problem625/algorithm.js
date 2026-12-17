// Custom trace for problem 625. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/bitsAndTextBatch.js';

const base = definitions[625];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { small: 1, factor: 2, impossible: 3, assemble: 4 };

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
  const { num } = input;
  const { frames, emit } = recorder({ sequence: [num] });
  emit(base.goal, {}, 'start');
  if (num < 10) {
    emit('A single decimal digit is already its own product, so it is the smallest answer.', { sequence: [num], output: [num], codeStage: 'small', metrics: { num } }, 'inspect');
    finish(frames, num);
    return { input, result: num, frames };
  }
  let remaining = num; const digits = [], log = [];
  for (let d = 9; d >= 2; d--) {
    let used = 0;
    while (remaining % d === 0) {
      remaining /= d; digits.push(d); used++;
      log.push([d, `${remaining * d} / ${d}`, remaining]);
      emit(`${d} divides the target, so peel it off. Large digits first keep the digit count minimal. ${remaining} remains.`, {
        sequence: [...digits], index: digits.length - 1, output: [...digits], outputIndex: digits.length - 1,
        table: log.map(r => [...r]), tableHeaders: ['Digit', 'Division', 'Remaining'], tableCaption: `Dividing ${num} by digits from 9 down to 2`,
        codeStage: 'factor', metrics: { digit: d, remaining, digitsChosen: digits.length },
      }, 'update');
    }
    if (!used && remaining > 1) {
      log.push([d, `${remaining} not divisible`, remaining]);
      emit(`${d} no longer divides ${remaining}, so it is skipped.`, {
        sequence: [...digits], output: [...digits], table: log.map(r => [...r]), tableHeaders: ['Digit', 'Division', 'Remaining'],
        tableCaption: `Dividing ${num} by digits from 9 down to 2`, codeStage: 'factor', metrics: { digit: d, remaining },
      }, 'inspect');
    }
  }
  if (remaining !== 1) {
    emit(`${remaining} is left over: no digit from 2 to 9 divides it, so no digit product can equal ${num}.`, {
      sequence: [...digits], output: [...digits], table: log.map(r => [...r]), tableHeaders: ['Digit', 'Division', 'Remaining'], codeStage: 'impossible', metrics: { remaining },
    }, 'inspect');
    finish(frames, 0);
    return { input, result: 0, frames };
  }
  digits.reverse();
  const candidate = Number(digits.join('')), result = candidate <= 2147483647 ? candidate : 0;
  emit(`Reversing the factors puts digits in ascending order, giving ${candidate}${candidate <= 2147483647 ? '.' : ', which exceeds the signed 32-bit limit, so the answer is 0.'}`, {
    sequence: [...digits], output: [...digits], table: [['Candidate', candidate], ['Fits in 32 bits', candidate <= 2147483647 ? 'yes' : 'no']], tableHeaders: ['Quantity', 'Value'],
    codeStage: 'assemble', metrics: { candidate: String(candidate), withinLimit: candidate <= 2147483647 },
  }, 'update');
  finish(frames, result);
  return { input, result, frames };
}
