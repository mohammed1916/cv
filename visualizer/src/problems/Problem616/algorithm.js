// Custom trace for problem 616. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/bitsAndTextBatch.js';

const base = definitions[616];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { cover: 2, render: 4 };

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
  const { s, words } = input;
  const chars = s.split('');
  const { frames, emit } = recorder({ sequence: chars });
  emit(base.goal, { output: chars.map(() => '·') }, 'start');
  const covered = Array(s.length).fill(false);
  const marksOf = () => Object.fromEntries(covered.map((y, j) => [j, y ? 'bold' : 'plain']));
  for (let i = 0; i < s.length; i++) {
    let end = i; const matched = [];
    for (const w of words) if (s.startsWith(w, i)) { end = Math.max(end, i + w.length); matched.push(w); }
    for (let j = i; j < end; j++) covered[j] = true;
    emit(matched.length
      ? `Words ${matched.map(w => `"${w}"`).join(', ')} start at ${i}; the farthest one reaches ${end - 1}, so those characters join the bold coverage (overlaps simply merge).`
      : covered[i] ? `No word starts at ${i}, but an earlier overlapping match already covers it.` : `No word starts at ${i} and nothing covers it, so it stays plain.`, {
      sequence: chars, index: i, window: matched.length ? [i, end - 1] : undefined, marks: marksOf(),
      output: covered.map(v => (v ? 'B' : '·')), table: [['Matches starting here', matched.join(', ') || 'none'], ['Farthest end', end - 1], ['Covered so far', covered.filter(Boolean).length]],
      tableHeaders: ['Quantity', 'Value'], codeStage: 'cover', metrics: { position: i, matches: matched.join(', ') || 'none', farthestEnd: end },
    }, 'update');
  }
  let answer = '', tags = 0;
  const pieces = [];
  for (let i = 0; i < s.length; i++) {
    if (covered[i] && (i === 0 || !covered[i - 1])) { answer += '<b>'; tags++; }
    answer += s[i];
    if (covered[i] && (i === s.length - 1 || !covered[i + 1])) answer += '</b>';
    pieces.push(answer);
  }
  emit('Tags appear only where coverage switches on or off, so touching and overlapping matches share one pair of tags.', {
    sequence: chars, marks: marksOf(), output: [answer], table: [['Bold runs', tags]], tableHeaders: ['Quantity', 'Value'], codeStage: 'render',
  }, 'update');
  finish(frames, answer);
  return { input, result: answer, frames };
}
