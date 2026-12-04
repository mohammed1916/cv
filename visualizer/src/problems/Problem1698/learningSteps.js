// Scene narration for the guided story. Pure JS: beats are built from the same trace frames the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge examples. Each edge scene runs its own input, so its picture does not depend on the user's input.
export const edgeCases = [
  { sceneId: 'edge-repeated-letter', input: '"kkkk"', note: 'Every window in kkkk is made only of k. The distinct pieces are k, kk, kkk and kkkk, so the many windows collapse to four.' },
  { sceneId: 'edge-all-distinct', input: '"xyz"', note: 'No letter repeats, so no two windows have the same text. Every nonempty window counts, and xyz has six of them.' },
  { sceneId: 'edge-single-letter', input: '"q"', note: 'A one-character string has exactly one nonempty substring, the character itself.' },
  { sceneId: 'edge-two-letters', input: '"zy"', note: 'Reversing the letters does not change the count. The pieces are z, y and zy, which are all different.' },
  { sceneId: 'edge-repeated-block', input: '"pqpqp"', note: 'The block pq appears twice, but it is counted once. Repeats that start at different places add nothing new.' },
  { sceneId: 'edge-overlapping-repeats', input: '"noon"', note: 'The letter o appears twice and the pieces overlap. Only distinct texts are counted, so noon has eight.' },
];

export const edgeRun = sceneId => {
  const found = edgeCases.find(edge => edge.sceneId === sceneId);
  return found ? buildTrace(parseInput(found.input)) : null;
};

const TEXT = {
  'problem-input-output': 'The input is one string of lowercase letters. The output is one number: how many different nonempty substrings the string contains. Two pieces with the same text count once, wherever they appear.',
  'problem-count-goal': 'A substring is any run of consecutive characters. A string of length n has many of them, but the question counts distinct texts rather than places they occur. Repeats are the whole difficulty.',
  'req-count-distinct': 'Two windows with identical text are one distinct substring. Counting every start and end pair would overcount repeated text. The method must keep the first appearance and ignore the rest.',
  'req-nonempty': 'The empty string is never counted. Every substring used has at least one character, so the shortest pieces are single letters. A string of length n has at least n distinct pieces.',
  'req-input-domain': 'The visual accepts a JSON string of 1 to 16 lowercase letters. The cap keeps the trace readable on screen. Any other input is rejected before the trace is built.',
  'intuition-prefixes': 'Take every suffix, the tail of the string from some position to the end. Every substring is a prefix of one of these suffixes. Counting prefixes of all suffixes therefore reaches every substring, but also counts repeats.',
  'intuition-neighbours': 'Sort the suffixes alphabetically. Suffixes that begin with the same text end up next to each other. The suffix just before a given one shares as much leading text as possible with it.',
  'intuition-subtract-shared': 'The shared prefix with the previous neighbour was already counted by that neighbour. A suffix therefore adds its own length minus that shared length. Summing these new parts gives the number of distinct substrings.',
  'alt-set-of-substrings': 'Generate every substring and insert it into a hash set; the set size is the answer. This is easy to write and correct. It creates about n squared substrings, each up to n characters long, so it is heavy in time and memory.',
  'alt-hash-windows': 'For each window length, slide across the string and hash each window, then count distinct hashes per length. This avoids storing full strings. It still checks every window, so the work grows with n squared.',
  'alt-sorted-suffixes': 'Sort the suffixes, then count only the new prefixes each one contributes beyond its neighbour. This never builds the full set of substrings. The visual uses this method.',
  'chosen-sorted-suffixes': 'The sorted-suffix method is chosen because its counting rule is local: each suffix adds exactly its new prefixes. The implementation scenes that follow run this rule on the chosen input.',
  'impl-sort': 'Sorting the suffixes places equal beginnings side by side. The sorted order is the list the counting rule walks through. Nothing is counted yet.',
  'impl-done': 'The running total is the answer: the sum of every suffix contribution. It equals the number of distinct nonempty substrings.',
};

const STEP_PHASES = { 'impl-sort': 'sort', 'impl-add': 'add', 'impl-done': 'done' };

// Edge scenes read their own authored input, so their narration names it.
function edgeBeat(scene) {
  const edge = edgeCases.find(item => item.sceneId === scene.id);
  const run = edgeRun(scene.id);
  return [{ title: scene.title, narration: `${edge.note} The trace gives ${run.result} for ${edge.input}.` }];
}

export function getLearningSteps({ scene, run }) {
  if (edgeCases.some(item => item.sceneId === scene.id)) return edgeBeat(scene);

  const phase = STEP_PHASES[scene.id];
  if (phase) {
    if (!run) return [];
    const frames = run.frames.filter(frame => frame.phase === phase);
    return frames.map(frame => {
      if (phase === 'add') {
        const narration = `${frame.message} Only the part beyond the shared prefix is new, because the previous suffix already counted the shared part. The running total is now ${frame.snapshot.distinct}.`;
        return { title: scene.title, narration, step: frame };
      }
      return { title: scene.title, narration: `${TEXT[scene.id]} ${frame.message}`, step: frame };
    });
  }

  const text = TEXT[scene.id];
  return text ? [{ title: scene.title, narration: text }] : [{ title: scene.title, narration: scene.title }];
}
