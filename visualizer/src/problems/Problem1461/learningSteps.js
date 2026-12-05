// Narration for the guided story of 1461. Pure JS: no JSX, no DOM.
// Edge-case scenes use fixed inputs so their claims never depend on the learner's run.
import { buildTrace } from './algorithm.js'

// Each requirement edge case is a scene with its own fixed input and the answer its narration states.
export const EDGE_CASES = [
  { id: 'one-bit-string', title: 'One character, one bit', s: '0', k: 1, answer: false,
    narration: 'A one-character string with k equal to 1 has a single window. There are two codes of length 1, so one window cannot cover both, and the answer is false.' },
  { id: 'too-few-windows', title: 'Too few windows', s: '0101', k: 3, answer: false,
    narration: 'Four characters with k equal to 3 give only two windows. There are eight codes of length 3, so the solver returns false before it reads any window.' },
  { id: 'exact-window-count', title: 'Exactly enough windows', s: '00110', k: 2, answer: true,
    narration: 'Five characters with k equal to 2 give exactly four windows. Four codes of length 2 exist, so every window must be a different code for a true answer. Here the windows are 00, 01, 11 and 10, which is every code.' },
  { id: 'single-bit-codes', title: 'Both single-bit codes', s: '10', k: 1, answer: true,
    narration: 'With k equal to 1 the only codes are 0 and 1. The string 10 has one window per character, and both characters appear, so the answer is true.' },
  { id: 'early-exit', title: 'Stopping early', s: '0011', k: 1, answer: true, stopsAt: 2,
    narration: 'The solver stops as soon as the set reaches its target size. In 0011 the first 1 arrives at position 2, which completes both codes, so the last character is never read and the answer is true.' },
  { id: 'repeated-windows', title: 'Repeated windows', s: '0101010', k: 2, answer: false,
    narration: 'Six windows is more than four codes, so the window count alone does not reject this input. The windows alternate between 01 and 10, so the set never grows past two entries and the answer is false.' },
  { id: 'one-code-missing', title: 'One code missing', s: '00001111', k: 2, answer: false,
    narration: 'The string has plenty of windows, and 00, 01 and 11 all appear. The code 10 never appears, because a 1 is never directly followed by a 0. One missing code is enough to return false.' },
  { id: 'maximum-k', title: 'Largest k', s: '0'.repeat(300), k: 12, answer: false,
    narration: 'The largest k the visualizer accepts is 12, which needs 4096 distinct codes. A 300-character string has only 289 windows, so the answer is false before any window is read.' },
]

const EDGE_BY_ID = new Map(EDGE_CASES.map(edge => [edge.id, edge]))

// Windows the trace reads: none for a short input, up to and including the stop window otherwise.
export function windowsRead(s, k, snapshot) {
  if (snapshot.reason === 'short') return 0
  return typeof snapshot.start === 'number' ? snapshot.start + 1 : s.length - k + 1
}

// The distinct codes among the first `read` windows, in order of first appearance.
export function seenCodes(s, k, read) {
  const seen = []
  for (let i = 0; i < read; i++) {
    const code = s.slice(i, i + k)
    if (!seen.includes(code)) seen.push(code)
  }
  return seen
}

// Each edge case's trace, summarised for the picture: its windows, the answer and how many windows were read.
export function edgeExample(edge) {
  const { frames, result } = buildTrace({ s: edge.s, k: edge.k })
  const windows = edge.s.length - edge.k + 1
  const codes = windows > 0 && windows <= 16 ? Array.from({ length: windows }, (_, i) => edge.s.slice(i, i + edge.k)) : undefined
  const last = frames.at(-1).snapshot
  const read = windowsRead(edge.s, edge.k, last)
  return { s: edge.s, k: edge.k, result, needed: 2 ** edge.k, windows, codes, read, short: last.reason === 'short', stopAt: last.start ?? null, seen: seenCodes(edge.s, edge.k, read) }
}

const TEXT = {
  'input-output': { title: 'Input and output', narration: 'The input is a binary string s and a length k between 1 and 12. The answer is true when every binary string of length k appears somewhere in s as a contiguous piece, and false otherwise.' },
  'expected-answer': { title: 'What true and false mean', narration: 'A true answer means the string contains all 2 to the power k codes of length k. A false answer means at least one code never appears as a window, and the solver does not need to say which one is missing.' },
  'count-codes': { title: 'Count the target', narration: 'The reason to start with a count is that the goal is a fixed target: every code of length k must be seen. There are 2 to the power k codes of length k, so the target is known before a single character is read.' },
  'sliding-windows': { title: 'Visit every window', narration: 'The reason to visit windows is that any code inside s must begin at some position. Moving the window one step at a time visits every contiguous piece of length k, so no code can hide between two checked positions.' },
  'distinct-set': { title: 'Keep distinct codes', narration: 'The reason for a set is that repeated windows add nothing new. A set keeps one copy of each string, so its size counts the distinct codes seen so far, and when that size reaches the target the scan can stop.' },
  'brute-force-codes': { title: 'Brute force over codes', narration: 'The brute force method lists all 2 to the power k codes and tests each one against the whole string with a substring search. Each search can take up to n times k steps, so the total cost is about 2 to the power k times n times k. It is the simplest to write, but it scans the same string again for every code.' },
  'sliding-window-set': { title: 'Sliding window set', narration: 'The sliding window set method reads each window once and inserts it into a set. Copying and hashing a window costs about k steps, so the total is about n times k, and the set holds at most 2 to the power k codes. This is the method the visualizer uses.' },
  'bit-table': { title: 'Bit table', narration: 'The bit table method gives each code a slot in a boolean array of size 2 to the power k, and marks the slot for each window by its numeric value. Converting a window to a number takes about k steps, so the time is still about n times k with a fixed table size. It avoids string keys, but the bit arithmetic is harder to read.' },
  'chosen-approach': { title: 'The choice', narration: 'The sliding window set is the choice because it makes one pass over the string and can stop early. It needs no bit arithmetic, and its memory is bounded by the number of codes, which is at most 4096 here. The brute force method is kept only as a comparison.' },
}

const IMPLEMENTATION = {
  'impl-start': { phase: 'start', note: 'The start frame sets the target and checks the window count. The target is the number of codes, which the set must reach.' },
  'impl-inspect': { phase: 'inspect', note: 'Each inspect frame reads the length-k window at the current position. That window is the candidate code for this step.' },
  'impl-update': { phase: 'update', note: 'Each update frame adds the window to the set of codes seen. The set size is the running count of distinct codes.' },
  'impl-done': { phase: 'done', note: 'The done frame returns the answer. It is either the early true return or the final size check.' },
}

export function getLearningSteps({ scene, run }) {
  if (EDGE_BY_ID.has(scene.id)) {
    const edge = EDGE_BY_ID.get(scene.id);
    return [{ title: edge.title, narration: edge.narration, example: edgeExample(edge) }];
  }
  if (TEXT[scene.id]) return [{ title: TEXT[scene.id].title, narration: TEXT[scene.id].narration }];
  const impl = IMPLEMENTATION[scene.id];
  if (impl) {
    if (!run?.frames) return [];
    return run.frames.filter(frame => frame.phase === impl.phase).map(step => ({
      title: scene.title,
      narration: `${impl.note} ${step.message}`,
      step,
    }));
  }
  return [];
}
