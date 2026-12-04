// Guided-story narration and edge examples for Stone Game VI. Pure JavaScript: no JSX here.
// Narration for the implementation scenes comes from the same trace frames the walkthrough uses.

// Authored edge inputs. Each one exercises one requirement or edge scene below.
export const edgeExamples = [
  { id: 'edge-single-stone', label: 'One stone', alice: [7], bob: [2] },
  { id: 'edge-identical-values', label: 'Identical values', alice: [3, 3, 3, 3], bob: [3, 3, 3, 3] },
  { id: 'edge-combined-tie', label: 'Equal combined values', alice: [2, 8, 5], bob: [8, 2, 5] },
  { id: 'edge-bob-second', label: 'Bob wins as second mover', alice: [1, 1, 1], bob: [9, 9, 9] },
  { id: 'edge-max-length', label: 'Sixteen stones, tie', alice: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], bob: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1] },
];

export const edgeExampleFor = id => edgeExamples.find(example => example.id === id) ?? null;

// Each implementation scene shows the frames of one trace phase. The lead sentence says why the phase exists.
const LEAD = {
  total: 'Start by adding each stone\'s two values, because both players care about that combined worth.',
  sort: 'Rank the stones from the largest combined value down, since the biggest stone is the most contested.',
  take: 'Now the turns run in ranked order: Alice takes the even positions and Bob the odd ones.',
  score: 'Compare what each player collected once every stone is taken.',
  done: 'The answer is the sign of Alice\'s total minus Bob\'s total.',
};

const EXTRA = {
  take: 'Choosing the highest remaining stone both gains its value and denies it to the opponent.',
};

// Static narration for the non-trace scenes. Each beat is two to four sentences.
const TEXT = {
  'input-output': 'The input gives two equal-length lists, one for Alice\'s values and one for Bob\'s. The output is 1 if Alice wins, -1 if Bob wins, and 0 on a tie. Each list has between 1 and 16 entries, and every value is from 1 to 100.',
  'winner-rule': 'Each stone has one value for Alice and one for Bob. The player with the larger total at the end wins. Equal totals are possible, and the answer reports them as 0.',
  'every-stone-taken': 'Each stone is taken exactly once, so after as many turns as there are stones the table is empty. Nobody can keep a stone out of play. Only the order of picks decides who ends up with each stone.',
  'one-stone-per-turn': 'A turn takes exactly one stone, and players alternate starting with Alice. Passing is not allowed. Alice takes the odd-numbered turns and Bob takes the even-numbered ones.',
  'score-own-value': 'A player\'s score is the sum of their own values for the stones they took. The other player\'s value on those stones never counts for them. The difference between the two totals decides the winner.',
  'edge-single-stone': 'With one stone, Alice takes it on the only turn and Bob takes nothing. The example gives Alice 7 and Bob 2 on that stone. Bob\'s value never counts because he never takes it, so the answer is 1.',
  'edge-identical-values': 'Here every stone has the same value for both players, and there are four stones. Each player takes two, so the totals match and the answer is a tie, 0. Equal values on every stone give neither side an advantage.',
  'edge-combined-tie': 'Three stones share the same combined value of 10, so the sort keeps their lower indices first. Alice takes stone 0, Bob takes stone 1, and Alice takes stone 2. Alice collects 7 to Bob\'s 2, so the answer is 1.',
  'edge-bob-second': 'Bob moves second, yet he can still win. In this example Alice takes two stones worth 1 each to her, and Bob takes the stone worth 9 to him. Bob\'s total of 9 beats Alice\'s 2, so the answer is -1.',
  'edge-max-length': 'The largest allowed input has 16 stones, and this example is built so the totals tie. Every stone has combined value 17, so the order is simply 0 through 15. Alice and Bob each collect 64, and the answer is 0.',
  'chosen-strategy': 'Sort by combined value, then alternate picks: Alice takes the even positions and Bob the odd ones. Compare the two totals at the end. This runs in O(n log n) time and agrees with an exhaustive search on small inputs.',
};

const INTUITION = {
  'sum-priority': 'Taking a stone gives you its value and removes that stone from your opponent. So the combined value is the right measure of how much a stone matters. A stone with a large combined value is worth fighting for.',
  'denial': 'Taking a stone also denies the opponent their value on that stone. A move\'s real worth is the value you gain plus the value the opponent loses, and those two parts add up to the combined value. That is why the combined value is the ranking key.',
  'alternate-picks': 'Both players can see the same ranking, so each takes the strongest stone left on their turn. The first player takes the highest combined value, the second takes the next, and so on. Alternating keeps the picks balanced.',
};

const ALTERNATIVES = {
  'own-value-greedy': 'Picking the stone with the largest personal value looks sensible. It ignores what that stone is worth to the opponent, who would be glad to take it. Two stones with the same personal value can be worth very different amounts once denial is counted.',
  'exhaustive-search': 'Trying every order of picks finds the exact answer. Each turn branches over every remaining stone, so the search grows as n factorial. It is correct, but it is far too slow for 16 stones.',
  'sorted-alternation': 'Sorting once and alternating picks is much faster. The sort takes O(n log n) time and the turns take linear time. The method depends on the combined-value argument, which the intuition scenes justify.',
};

function sentenceBeat(scene, text) {
  return [{ title: scene.title, narration: text }];
}

// Trace-driven beats for one implementation phase. Each beat is the lead, the frame's own message and, for turns, the reason.
function phaseBeats(scene, run) {
  const frames = run.frames.filter(frame => frame.phase === scene.id);
  return frames.map(frame => {
    const parts = [LEAD[scene.id], frame.message, EXTRA[scene.id]].filter(Boolean);
    return { title: scene.title, narration: parts.join(' '), step: frame };
  });
}

// Every scene yields at least one beat. Implementation beats are the trace frames of that phase.
export function getLearningSteps({ scene, run }) {
  if (!scene) return [];
  if (['total', 'sort', 'take', 'score', 'done'].includes(scene.id)) {
    if (!run) return [];
    const beats = phaseBeats(scene, run);
    return beats.length ? beats : sentenceBeat(scene, LEAD[scene.id]);
  }
  if (scene.id === 'sum-priority' || scene.id === 'denial' || scene.id === 'alternate-picks') {
    return sentenceBeat(scene, INTUITION[scene.id]);
  }
  if (ALTERNATIVES[scene.id]) return sentenceBeat(scene, ALTERNATIVES[scene.id]);
  if (TEXT[scene.id]) return sentenceBeat(scene, TEXT[scene.id]);
  return sentenceBeat(scene, scene.title ?? '');
}

