// Pure narration for the guided story (no JSX). LearningScenes.jsx draws the pictures from the same run.

// Inputs for the edge scenes. Each one is authored for this tutorial and differs from the problem's examples.
export const EDGE_EXAMPLES = {
  'edge-room-for-all': { label: 'Room for every box', input: '{"boxTypes":[[3,4],[2,7]],"truckSize":9}' },
  'edge-one-slot': { label: 'One truck slot', input: '{"boxTypes":[[2,5],[4,9]],"truckSize":1}' },
  'edge-equal-units': { label: 'Equal units', input: '{"boxTypes":[[3,6],[5,6],[1,6]],"truckSize":4}' },
  'edge-single-type': { label: 'One box type', input: '{"boxTypes":[[6,2]],"truckSize":4}' },
  'edge-partial-last': { label: 'Last type only partly fits', input: '{"boxTypes":[[2,8],[3,5]],"truckSize":3}' },
};

// Sentences for each scene that is not an execution step. Each beat is two to four sentences.
const TEXT = {
  'input-output': [
    'The input lists box types, and each type is a pair: how many boxes there are and how many units each box holds.',
    'A separate truck size limits how many boxes fit in total, whatever their type.',
    'The output is one number: the largest total of units the truck can carry.',
  ],
  'expected-output': [
    'The answer is a single total of units, not a list of boxes.',
    'Only the number of boxes chosen from each type matters for that total.',
  ],
  'goal': [
    'The goal is to maximise the units on the truck.',
    'The truck is limited by how many boxes it holds, so units are the thing to gain.',
  ],
  'box-types': [
    'Each box type has two numbers: its count and its units per box.',
    'Taking one box of a type adds its units per box to the total and uses one slot.',
  ],
  'truck-capacity': [
    'The truck capacity counts boxes, not units.',
    'A box with 1 unit and a box with 100 units cost the same single slot.',
  ],
  'edge-room-for-all': [
    'When the truck has room for every box, every box is loaded and nothing is left out.',
    'The loop simply takes each type whole, and the total is the sum over all types.',
  ],
  'edge-one-slot': [
    'With one slot, only one box can ever be loaded.',
    'The answer is therefore the best single box, which is the one with the most units per box.',
  ],
  'edge-equal-units': [
    'When every type has the same units per box, the order of the types makes no difference to the total.',
    'Only the number of slots filled matters, so any order gives the same answer.',
  ],
  'edge-single-type': [
    'With one box type there is nothing to compare, so the question is how many of that type to take.',
    'The answer is the smaller of the box count and the truck size, times the units per box.',
  ],
  'edge-partial-last': [
    'Sometimes the room left is smaller than the next type has boxes.',
    'In that case only part of the type is taken, and the rest of the boxes stay behind.',
  ],
  'slot-value': [
    'Every slot on the truck holds exactly one box, and each box has a fixed number of units.',
    'So a slot is worth the units of the box that fills it, and the goal is to fill each slot with a valuable box.',
  ],
  'densest-first': [
    'Boxes that give more units per slot are always at least as good to load, so take the densest type first.',
    'Take as many of that type as fit, and move down to the next density only when the room runs out or the type is used up.',
  ],
  'exchange-argument': [
    'Suppose a slot holds a box with fewer units while a denser box is left unloaded.',
    'Swapping the two boxes keeps the slot count the same and raises the total, so the sparser choice never helps.',
  ],
  'alt-brute-force': [
    'One approach tries every possible number of boxes from every type and keeps the best total.',
    'This is correct, but the number of splits grows very fast with the number of types.',
  ],
  'alt-sort-by-count': [
    'Another idea sorts by box count and takes the types with the most boxes first.',
    'This is wrong: with a truck size of 1 and types [[5,1],[1,10]], it loads a 1-unit box while a 10-unit box was available.',
  ],
  'alt-dp': [
    'A dynamic programme can track, for each number of slots used, the best total so far.',
    'It is correct for any input in range, but it costs time proportional to the truck size times the number of boxes.',
  ],
  'chosen-greedy': [
    'The chosen strategy sorts by units per box and fills the truck from the top.',
    'The exchange argument shows it is optimal, and the cost is one sort rather than a search over splits.',
  ],
};

const PHASE_SCENES = { 'trace-sort': 'sort', 'trace-load': 'load', 'trace-full': 'full', 'trace-done': 'done' };

// Shown when a phase has no frame for the input. Each is two sentences, like the other beats.
const FALLBACK = {
  full: 'The room never reaches zero for this input, so the truck is not full. The loop ends after the last box type with room still left.',
  missing: 'This phase does not run for this input. The loop still finishes every type it reaches.',
};

function stepBeats(scene, run) {
  const phase = PHASE_SCENES[scene.id];
  const sorted = run.frames[0]?.sorted ?? [];
  const frames = run.frames.filter(frame => frame.phase === phase);
  if (!frames.length) {
    return [{ title: scene.title, narration: phase === 'full' ? FALLBACK.full : FALLBACK.missing }];
  }
  const narrate = {
    sort: frame => `Order the box types by units per box, highest first. ${frame.message} Only this order matters, because the loop reads the list from the front.`,
    load: frame => `Type ${frame.index + 1} of ${sorted.length} is next in density order. ${frame.message} The take is the smaller of the boxes available and the room left, and units add take times units per box.`,
    full: frame => `The room has reached zero, so the truck cannot take another box. ${frame.message} The loop stops, and later types are not loaded because they carry no more units per box.`,
    done: frame => `Every box the truck carries has been counted. ${frame.message} That total is the largest possible, because each slot went to the densest box still available.`,
  }[phase];
  return frames.map(frame => ({ title: scene.title, narration: narrate(frame), step: frame }));
}

// Each scene returns at least one beat. Implementation scenes return one beat per frame of their phase.
export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES[scene.id]) return run ? stepBeats(scene, run) : [];
  const sentences = TEXT[scene.id];
  if (!sentences) return [];
  return [{ title: scene.title, narration: sentences.join(' ') }];
}
