// Pure JS (no JSX): scene text, fixed edge-case inputs, and narration beats for the guided story.
import { buildTrace } from './algorithm.js'

// Requirement scenes: each one is a rule or boundary the solver handles in its own way.
// The answer is checked against the simulation by learningSteps.test.mjs.
export const EDGE_CASES = [
  { id: 'no-exchange-possible', title: 'Too few bottles to trade', numBottles: 3, numExchange: 5, answer: 3,
    note: 'Fewer bottles than the exchange rate means no group of empties can ever form. The only bottles are the ones drunk at the start.' },
  { id: 'minimal-input', title: 'Smallest possible input', numBottles: 1, numExchange: 2, answer: 1,
    note: 'One bottle with the smallest exchange rate is the minimal case. Nothing can be traded, so the single bottle is the whole answer.' },
  { id: 'exact-first-exchange', title: 'Exactly one exchange', numBottles: 4, numExchange: 4, answer: 5,
    note: 'The empties match the rate exactly, so one trade happens. The one new bottle leaves a single empty, which is below the rate, so the loop stops.' },
  { id: 'exact-multiple', title: 'No leftover empties', numBottles: 8, numExchange: 4, answer: 10,
    note: 'Eight empties split into two full groups of four with nothing left over. The two new bottles leave two empties, which is below four.' },
  { id: 'smallest-exchange-rate', title: 'Rate of two', numBottles: 7, numExchange: 2, answer: 13,
    note: 'With a rate of two, every pair of empties becomes one full bottle. Almost every empty is recycled, so the bonus equals the bottle count minus one.' },
  { id: 'remainder-carried', title: 'Leftover empties carry over', numBottles: 10, numExchange: 3, answer: 14,
    note: 'Ten empties trade three at a time, and one empty is left aside. That leftover joins the empties from the next round instead of being lost.' },
  { id: 'long-chain', title: 'Many rounds in a row', numBottles: 97, numExchange: 7, answer: 113,
    note: 'Ninety-seven bottles with a rate of seven keep recycling for many rounds. Each round passes its leftovers on to the next one until fewer than seven empties remain.' },
  { id: 'maximum-exchange-rate', title: 'Largest exchange rate', numBottles: 100, numExchange: 100, answer: 101,
    note: 'The largest rate needs one hundred empties for a single trade. That trade returns one bottle, which leaves one empty, so the loop stops after one round.' },
  { id: 'maximum-bottles', title: 'Largest bottle count', numBottles: 100, numExchange: 2, answer: 199,
    note: 'The largest bottle count with the smallest rate recycles the most. Every empty is traded until only one is left.' },
];

const EDGE_BY_ID = Object.fromEntries(EDGE_CASES.map(edge => [edge.id, edge]));

export function edgeRun(id) {
  const edge = EDGE_BY_ID[id];
  return edge ? buildTrace({ numBottles: edge.numBottles, numExchange: edge.numExchange }) : null;
}

// Implementation scenes: one per trace operation kind (the frame phase).
const IMPLEMENTATION = {
  'impl-start': { phase: 'start', extra: 'Drinking first is what puts empties into play, so every later trade starts from this count.' },
  'impl-exchange': { phase: 'exchange', extra: 'Only complete groups can be traded, so the trade count is the empties divided by the rate, rounded down.' },
  'impl-drink': { phase: 'drink', extra: 'The bottles just received are drunk and added to the total, and each one becomes an empty again for a later round.' },
  'impl-stop': { phase: 'stop', extra: 'The loop condition fails here, so no further trade is possible and the remaining empties are left over.' },
  'impl-done': { phase: 'done', extra: 'The running total is the answer the function returns.' },
};

export const IMPLEMENTATION_PHASES = Object.fromEntries(Object.entries(IMPLEMENTATION).map(([id, value]) => [id, value.phase]));

// Text scenes: narration is written here, with 2 to 4 sentences each.
const TEXT = {
  'input-output': 'The input gives numBottles full bottles and numExchange, the number of empty bottles needed for one new full bottle. The output is the total number of bottles that can be drunk. Both numbers are whole numbers within the limits shown in the input rules.',
  'answer-meaning': 'Every bottle drunk counts once, including the bottles received from exchanges. The question asks only for that total, not for the number of exchanges. The answer is therefore never smaller than the number of bottles you start with.',
  'recycle-empties': 'Drinking a bottle leaves an empty bottle behind, so the empty count starts at the full count. Those empties are the only material the exchange rule can spend. Every bottle drunk therefore becomes a candidate for a later trade.',
  'group-trades': 'The exchange only works in complete groups of the rate, so the number of trades is the empties divided by the rate, rounded down. Each trade returns one full bottle, which is drunk and becomes an empty again.',
  'keep-remainder': 'Empties that do not form a full group cannot be traded yet, so they must not be thrown away. The remainder is the empties modulo the rate, and it is added to the new empties from the next round.',
  'brute-force-queue': 'A direct simulation puts each empty bottle into a queue and trades whenever the queue holds numExchange items. It is easy to follow and matches the story exactly. Its memory grows with numBottles, and its work grows with the total number of bottles drunk.',
  'recursive-rounds': 'The same rounds can be written as a recursive call on the new empty count, stopping when that count falls below the rate. The arithmetic is identical to the loop. Each round adds a stack frame, so the depth grows with the number of rounds.',
  'closed-form': 'The total equals numBottles plus the floor of (numBottles minus 1) divided by (numExchange minus 1). It runs in constant time and space, and the tests check it against the simulation for every pair up to 100. The story does not show where the formula comes from, so it is harder to explain.',
  'chosen-simulation': 'The simulation follows the story directly: each round trades the empties and recounts them. It keeps only a few counters and does one short step per round. That makes it simple to check, and the closed form is a shortcut worth knowing about.',
};

export const TEXT_SCENE_IDS = Object.keys(TEXT);

export const SCENE_IDS = [...TEXT_SCENE_IDS, ...EDGE_CASES.map(edge => edge.id), ...Object.keys(IMPLEMENTATION)];

export function getLearningSteps({ scene, run }) {
  const id = scene.id;
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }];
  const edge = EDGE_BY_ID[id];
  if (edge) {
    const sentence = `With ${edge.numBottles} bottles and an exchange rate of ${edge.numExchange}, the total is ${edge.answer}.`;
    return [{ title: scene.title, narration: `${edge.note} ${sentence}`, example: { numBottles: edge.numBottles, numExchange: edge.numExchange } }];
  }
  const implementation = IMPLEMENTATION[id];
  if (implementation) {
    if (!run) return [];
    return run.frames.filter(frame => frame.phase === implementation.phase).map(step => ({
      title: scene.title,
      narration: `${step.message} ${implementation.extra}`,
      step,
    }));
  }
  return [{ title: scene.title, narration: scene.title }];
}
