// Pure scene data for the guided story. No JSX here: narration and beats only.

// Authored edge inputs. Each one is checked by learningSteps.test.mjs against a hand-worked answer.
export const EDGE_EXAMPLES = {
  'edge-already-unique': 'xxxyy',
  'edge-all-singletons': 'abcdefg',
  'edge-one-letter': 'qqqqq',
}

// Five authored examples for the picker. Answers: 0, 6, 0, 1, 3.
export const examples = [
  { label: 'Already distinct counts', input: '{"s":"xxxyy"}' },
  { label: 'Seven letters, each once', input: '{"s":"abcdefg"}' },
  { label: 'One letter type', input: '{"s":"qqqqq"}' },
  { label: 'Two equal pairs and a smaller pair', input: '{"s":"mmmmnnnnoo"}' },
  { label: 'Three letters with equal counts', input: '{"s":"pppppqqqqqrrrrr"}' },
]

const plural = n => (n === 1 ? '' : 's');

// Frequencies for the run, read from the start frame: the trace sorts them largest first.
export function freqsOf(run) {
  return run?.frames?.[0]?.snapshot?.freqs ?? [];
}

// Each implementation scene owns the trace frames of one phase.
const IMPLEMENTATION = {
  'count-sort': { phase: 'start', intro: 'Count each letter and sort the frequencies from largest to smallest. This sorted list is the order the loop visits.' },
  'try-value': { phase: 'inspect', intro: 'Take the next count and set target to it. Then check whether target is already in the kept set.' },
  'lower-or-keep': { phase: 'update', intro: 'If target is already kept, lower it and count one deletion. When target is positive and free, it joins the kept set.' },
  'total-deletions': { phase: 'done', intro: 'Once every count has either a kept value or has reached zero, the running deletion total is the answer. Nothing else needs rescanning.' },
};

const TEXT = {
  'input-output': 'The input is a string s of 1 to 60 lowercase letters. Each letter has a frequency, the number of times it appears. The output is the fewest characters to delete so that no two remaining positive frequencies are equal.',
  'expected-answer': 'Only the number of deletions is returned. Each deletion lowers one letter count by exactly one. The trace below ends with that total for this input.',
  'requirement-distinct': 'Two letters that both remain must not share the same positive count. If two letters each have 5, one of them has to give up characters. The goal is to make every remaining positive count different.',
  'requirement-positive': 'Only positive counts have to differ. A letter whose count is zero has vanished from the string, so it no longer takes part in the comparison. Deleting every copy of a letter is allowed, but it costs that letter its full count.',
  'requirement-zero': 'Zero is free to repeat, because any number of letters can vanish. That is why the loop stops lowering a count as soon as it reaches zero. A zero never needs to be kept.',
  'requirement-lower-by-one': 'A single deletion removes exactly one character, so it lowers one count by exactly one. Moving a count from c down to k costs c minus k deletions. The trace pays for each lowering one step at a time.',
  'requirement-whole-letter': 'Removing a letter completely is the same as lowering its count to zero. It costs the full count, so it is used only after every positive value below it is taken. The loop reaches this case when target falls to zero.',
  'edge-already-unique': 'Edge case: every count already differs. Each letter keeps its own count, so no lowering happens. The answer is 0, and the trace shows no collision.',
  'edge-all-singletons': 'Edge case: every letter appears exactly once, so every count is 1. The first letter keeps 1, and each later letter must be lowered to zero. The answer is the number of distinct letters minus one.',
  'edge-one-letter': 'Edge case: only one letter type is present, so there is a single count and nothing can collide. The answer is 0, and the trace keeps that count unchanged.',
  'largest-first': 'Sort the counts from largest to smallest. A large count has the most room to stay high, so it gets first pick of its value. Smaller counts then adjust around the values already taken.',
  'highest-free-value': 'For each count, keep the highest positive value that no earlier letter has taken. Taking the highest free value deletes as few characters as possible at that step. Kept values are never released, so later counts see a fixed set.',
  'lower-until-free': 'If the wanted value is taken, lower it by one and pay one deletion. Repeat until the value is free or it reaches zero. Reaching zero means the letter is gone and causes no further collisions.',
  'try-all-keeps': 'Try every choice: each letter picks a kept value from 0 up to its count, and all positive picks must differ. Checking every combination gives the true minimum. The number of choices grows quickly, so it is only a check for small strings.',
  'smallest-first': 'Process the smallest counts first. This is easy to write, but a small count that takes a value early can use up a value a larger count needed. The solution does not use this order.',
  'input-order': 'Process the counts in the order the letters first appear. The result then depends on that accident of order, so there is no reason to trust it. The solution sorts first to remove that dependence.',
  'chosen-largest-first': 'Choose the largest-first greedy: sort the counts, then keep the highest free value for each. Sorting costs time in the number of letters, and the pass after it is one loop. The test file checks this choice against an exhaustive search on random small strings.',
};

const SCENE_IDS = Object.keys(TEXT).concat(Object.keys(IMPLEMENTATION));

// Narration for one scene. Returns beats: { title, narration, step? }.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  if (IMPLEMENTATION[scene.id]) {
    const { phase, intro } = IMPLEMENTATION[scene.id];
    const steps = run.frames.filter(frame => frame.phase === phase);
    return steps.map(step => ({ title: scene.title, narration: `${intro} ${step.message}`, step }));
  }
  if (scene.id === 'input-output') {
    const freqs = freqsOf(run);
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input the frequencies are ${freqs.join(', ')}.` }];
  }
  if (scene.id === 'expected-answer') {
    const n = run.result;
    return [{ title: scene.title, narration: `${TEXT[scene.id]} This input needs ${n} deletion${plural(n)}.` }];
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }];
  return [];
}

export const sceneIds = SCENE_IDS;
