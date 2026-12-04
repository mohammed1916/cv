import { buildTrace } from './algorithm.js'

// Original teaching inputs. Each requirement or edge scene shows one of these.
export const EDGE_SCENES = {
  'req-boundaries': { word1: ['mo', 'on'], word2: ['m', 'oon'] },
  'req-order': { word1: ['ab', 'cd'], word2: ['cd', 'ab'] },
  'edge-prefix-longer': { word1: ['pine'], word2: ['pin', 'es'] },
  'edge-middle-letter': { word1: ['cat', 'dog'], word2: ['cot', 'dog'] },
  'edge-single-chunk': { word1: ['red'], word2: ['red'] },
  'edge-first-letter': { word1: ['lake'], word2: ['bake'] },
  'edge-cross-boundary': { word1: ['sea', 'hut'], word2: ['seah', 'ut'] },
  'edge-late-mismatch': { word1: ['abcdefgh', 'abcdefgh', 'abcdefgh'], word2: ['abcdefgh', 'abcdefgh', 'abcdefgz'] },
};

const IMPLEMENTATION = ['start', 'pull', 'compare', 'done'];

const REQUIREMENT_TEXT = {
  'req-boundaries': 'Where the chunks break does not change the text. The first array cuts after "mo" and the second after "m", yet both spell the same word.',
  'req-order': 'Chunks must be read in their array order. Swapping two chunks changes the spelled text even though the same letters are used.',
  'edge-prefix-longer': 'Two strings can agree on a prefix and still differ in length. The shorter one runs out first, and the leftover letters make the arrays unequal.',
  'edge-middle-letter': 'A single wrong letter in the middle is enough to make the arrays unequal. Matching the start and end is not enough.',
  'edge-single-chunk': 'When each array holds one identical chunk, the walk is a single straight comparison. Every position matches, so the answer is true.',
  'edge-first-letter': 'A mismatch at the very first position ends the walk immediately. The rest of the arrays never needs to be read.',
  'edge-cross-boundary': 'Chunk cuts can fall in different places and still describe the same text. The walk must compare letters, not chunk pairs.',
  'edge-late-mismatch': 'A long run of matching letters does not guarantee equality. The walk must reach the last letter before the answer is known.',
};

const STATIC_TEXT = {
  'input-output': () => 'Each array is a list of chunks, and joining the chunks in order gives one string. The question is whether the two joined strings are identical.',
  'expected-answer': () => 'The answer is true only when both spelled strings match letter for letter and end together. A single different letter, or one string that is longer, gives false.',
  'intuition-stream': () => 'Flatten each array into a stream of characters and remember which chunk each one came from. Two streams that match position by position describe the same text.',
  'intuition-cursors': () => 'Instead of building streams, keep one cursor per array: a chunk index and a position inside that chunk. Each step reads one character from each cursor and moves it on.',
  'intuition-stop': () => 'The walk can stop at the first difference, because one mismatch already decides the answer. It also stops when a cursor runs out, and the leftover letters settle the rest.',
  'alt-join': () => 'Join each array into one string and compare the two with a single equality check. This is short and easy to trust, but it builds two full strings in memory.',
  'alt-streams': () => 'Build two character streams and compare them position by position. The idea is clear, but the streams cost memory proportional to the total number of letters.',
  'alt-cursors': () => 'Keep only two cursors and step through the letters without building anything. The time is linear in the total length and the extra space is constant.',
  'chosen-approach': () => 'Choose the two-cursor walk. It reads each letter once, stops early on a mismatch, and needs only two chunk indexes and two positions.',
};

const PHASE_REASON = {
  start: 'Both arrays are read as one sequence of letters each, so chunk edges no longer matter.',
  pull: 'Each array has a cursor on one letter, and it moves to the next chunk when the current one is used up.',
  compare: 'Equivalent arrays must give the same letter at every position.',
  done: 'The verdict depends on whether every letter matched and both arrays ended together.',
};

function edgeNarration(id, run) {
  const { result } = run;
  const { word1, word2 } = EDGE_SCENES[id];
  return `${REQUIREMENT_TEXT[id]} word1 spells "${word1.join('')}" and word2 spells "${word2.join('')}", so the answer is ${result}.`;
}

function implementationNarration(step, run) {
  const extra = {
    start: 'Compare the two letter sequences one position at a time.',
    pull: '',
    compare: `${step.snapshot.matched} letters match so far.`,
    done: `The result is ${run.result}.`,
  }[step.phase];
  return [PHASE_REASON[step.phase], step.message, extra].filter(Boolean).join(' ');
}

// Scene beats. Implementation scenes yield one beat per trace frame of their phase; other scenes yield one beat.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    if (!run) return [];
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: implementationNarration(step, run), step }));
  }
  if (EDGE_SCENES[scene.id]) {
    const edgeRun = run && EDGE_SCENES[scene.id] ? buildTrace(EDGE_SCENES[scene.id]) : null;
    return edgeRun ? [{ title: scene.title, narration: edgeNarration(scene.id, edgeRun) }] : [];
  }
  const text = STATIC_TEXT[scene.id];
  return text ? [{ title: scene.title, narration: text(run) }] : [];
}
