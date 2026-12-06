// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are chosen for the lesson, not copied from any problem statement.
export const edgeExamples = {
  smallestChoice: 2,
  fourPairs: 4,
  fivePairs: 5,
  sixPairs: 6,
  sevenPairs: 7,
  largest: 8,
}

// Each implementation scene shows the trace frames of one phase.
const PHASE_SCENES = new Set(['init', 'enter', 'add_open', 'blocked_open', 'add_close', 'blocked_close', 'record', 'done'])

const TEXT = {
  'input-output': 'The input is one integer n from 1 to 8. The output is every string of well-formed brackets that uses exactly n opening and n closing brackets. The scene shows the input as a count of pairs.',
  'expected-answer': 'For the current n, the answer is the full list of balanced strings of length 2n. Its size is a Catalan number, so it grows quickly as n grows. The scene shows that size for the current input.',
  'rule-balanced': 'A prefix is valid when it never has more closers than openers and never has more than n of either bracket. A complete answer has exactly n openers and n closers. These two checks are the only rules the search needs.',
  'open-before-close': 'A closer needs an unmatched opener in front of it. So the first bracket must be an opener, and a closer is allowed only when more openers than closers exist. This single fact explains the closing rule.',
  'prefix-decides': 'Whether a prefix can still be completed depends only on its open count, its close count and n. The exact characters already placed do not change the next choice. So the search can carry two numbers beside the string.',
  'prune-early': 'A branch that breaks a rule can never become a valid answer, so it can be cut before it grows. The search checks the rule at the moment it would add a bracket. This pruning keeps the search away from invalid strings.',
  'generate-all-filter': 'Try every string of 2n brackets and keep only the balanced ones. The result is correct, but it tests 2 to the power 2n strings. Most of them break a rule in their first few characters, so the work is far larger than the answer.',
  'split-by-first-pair': 'Every balanced string can be written as an opener, a balanced inside part, a closer, and a balanced rest. Building the two smaller parts gives the answers without generating invalid strings. It shows the same structure from a different angle.',
  'level-by-level': 'Keep the set of valid prefixes of each length, and extend every prefix by the brackets that are still allowed. This reaches the same answers, but it stores the whole frontier at once. Its memory grows with the number of frontier prefixes.',
  'chosen-strategy': 'Backtracking over prefixes is chosen because it builds only valid prefixes and keeps just one path in memory at a time. The two counts are enough to decide every choice. The implementation scenes follow this search one phase at a time.',
}

const EDGE = {
  'edge-smallest-choice': 'Two pairs is the smallest input where the order of brackets can vary. After the first opener, the next bracket can be an opener or a closer, and both branches can finish. The scene lists both answers for this input.',
  'edge-no-leading-close': 'A string may never start with a closer, because a closer would have no opener to match. The search never tries a closer on the empty prefix. Every answer therefore begins with an opener.',
  'edge-open-limit': 'Only n openers are available, so the search stops adding an opener once n of them are used. Adding one more would produce more than n pairs. The blocked step appears in the implementation scenes.',
  'edge-close-never-leads': 'A prefix may never have more closers than openers. A closer is allowed only while close is below open. This keeps every prefix on the path to a valid ending.',
  'edge-full-length-stop': 'A prefix is recorded only when it has exactly 2n characters. Shorter prefixes keep growing, and no prefix grows past 2n. The length check is what ends each branch.',
  'edge-no-duplicates': 'Each path through the search writes a different character sequence, so no answer is recorded twice. The recorded list can be checked by eye for this input. Its entries are all distinct strings.',
}

function countOf(n) {
  return buildTrace(n).result.length;
}

// Sentence-level narration for the edge scenes that report a count.
function edgeNarration(id) {
  if (id === 'edge-catalan-count') {
    const n = edgeExamples.sevenPairs;
    return `For n = ${n} the search records ${countOf(n)} answers. That number is the Catalan number C${n}, which also counts the balanced bracket strings. The scene shows the count without listing every answer.`;
  }
  if (id === 'edge-largest-n') {
    const n = edgeExamples.largest;
    return `The largest allowed input, n = ${n}, produces ${countOf(n)} answers. The search still visits only prefixes that can be completed. It never builds all 2 to the power 16 bracket strings.`;
  }
  return EDGE[id];
}

// Pick the example input for each edge-case scene from the authored set.
export function edgeInputFor(id) {
  const map = {
    'edge-smallest-choice': edgeExamples.smallestChoice,
    'edge-no-leading-close': edgeExamples.smallestChoice,
    'edge-open-limit': edgeExamples.fourPairs,
    'edge-close-never-leads': edgeExamples.fivePairs,
    'edge-full-length-stop': edgeExamples.sixPairs,
    'edge-catalan-count': edgeExamples.sevenPairs,
    'edge-largest-n': edgeExamples.largest,
    'edge-no-duplicates': edgeExamples.fourPairs,
  };
  return map[id];
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace-filtered' || PHASE_SCENES.has(scene.id)) {
    const phase = scene.phase ?? scene.id;
    if (!run) return [];
    const frames = (run.frames ?? []).filter(frame => frame.phase === phase);
    if (frames.length) {
      return frames.map(step => ({
        title: scene.title,
        narration: `${step.why ?? ''} ${step.message ?? ''}`.trim(),
        step,
      }));
    }
    return [{ title: scene.title, narration: `The ${phase} phase does not occur for the current input. The search skips it, so this scene has nothing to show. The other scenes cover the phases that do run.` }];
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }];
  return [{ title: scene.title, narration: edgeNarration(scene.id) ?? scene.title }];
}
