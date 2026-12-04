// Pure learning-scene logic for 1642. No JSX here: the scene component lives in LearningScenes.jsx.

// Edge example inputs. Each one is also one of the preset examples in algorithm.js (no duplicates).
export const EDGE_EXAMPLES = {
  'edge-descending': '{"heights":[9,7,4,2],"bricks":0,"ladders":0}',
  'edge-no-resource': '{"heights":[1,20],"bricks":0,"ladders":0}',
  'edge-ladder-every-climb': '{"heights":[2,5,3,10],"bricks":0,"ladders":3}',
  'edge-single-building': '{"heights":[6],"bricks":0,"ladders":0}',
  'req-bricks-run-out': '{"heights":[1,6,2,9,3,12],"bricks":5,"ladders":1}',
}

// Trace scenes: one scene per algorithm phase. Each maps to the frames with that phase.
export const TRACE_SCENE_PHASE = {
  'trace-start': 'start',
  'trace-climb': 'climb',
  'trace-ladder': 'ladder',
  'trace-stop': 'stop',
  'trace-done': 'done',
}

const PHASE_REASON = {
  start: 'Every walk begins on building 0 with the full supply of bricks and ladders. Nothing has been spent yet.',
  climb: 'Each step is compared with the building before it. Only a rise is a climb that needs a ladder or bricks.',
  ladder: 'The ladders go to the largest climbs seen so far, and the min-heap keeps the smallest of them on top. When the heap holds more climbs than there are ladders, the smallest one pays bricks.',
  stop: 'Bricks below zero mean the current climb cannot be paid for. The building just before it is the furthest we can stand on.',
  done: 'The walk ends either by running out of bricks or by reaching the last building. The result is the index of the furthest building we stood on.',
}

// Authored narration for the non-trace scenes. Every beat is two to four sentences.
export const SCENE_TEXT = {
  'problem-input': 'The input is a list of building heights, a number of bricks, and a number of ladders. The output is the index of the furthest building you can reach.',
  'problem-goal': 'You move one building at a time, starting at building 0. A rise costs the height difference, paid with one ladder or with bricks, while a step down or a flat step is free.',
  'req-start': 'You always stand on building 0 first, with all the bricks and ladders you were given. Nothing has been spent yet.',
  'req-climb-only': 'Only a step up to a taller building costs anything. A step down or a step to an equal height is free and is skipped.',
  'req-ladders-largest': 'One ladder covers one whole climb, so ladders belong on the largest climbs. A small climb is cheap to pay in bricks, so the ladders are saved for big ones.',
  'req-bricks-pay': 'A climb without a ladder costs its full height difference in bricks. The bricks left decide how far the walk can go.',
  'req-bricks-run-out': 'If the bricks drop below zero, that climb cannot be made, and the answer is the building just before it. If bricks never drop below zero, the answer is the last building.',
  'edge-descending': 'Edge case: every step goes down, so there are no climbs at all. No bricks or ladders are used and the last building is reached.',
  'edge-no-resource': 'Edge case: there are no bricks and no ladders. Any rise stops the walk at once, so building 1 cannot be reached.',
  'edge-ladder-every-climb': 'Edge case: there are enough ladders for every climb, so no bricks are spent. The last building is reached even with zero bricks.',
  'edge-single-building': 'Edge case: with one building there is nowhere to go. The answer is building 0 and nothing is spent.',
  'intuition-late-knowledge': 'You learn how big each climb is only when you reach it. You cannot yet know whether a later climb will be larger than the ones you have seen.',
  'intuition-heap-of-ladder-holders': 'Keep the climbs that currently hold ladders in a min-heap. The smallest of them sits on top, ready to give up its ladder when a bigger climb arrives.',
  'intuition-pay-smallest': 'When there are more climbs than ladders, the smallest climb in the heap is the one that pays bricks. It does not matter whether it is the new climb or an older one, because the heap always removes the smallest.',
  'alt-bricks-first': 'One option spends bricks on every climb and saves ladders for later. This can fail, because a huge climb that arrives after the bricks are gone needed a ladder.',
  'alt-binary-search': 'A binary search over the answer tests a candidate building by summing the climbs before it. The check is correct, but it repeats work that a single pass with a heap avoids.',
  'alt-sort-all': 'Another option collects all the climbs up to a target and gives ladders to the largest ones. It needs the whole list up front and sorts it again for every candidate target.',
  'chosen-min-heap': 'Chosen approach: a min-heap holds the climbs that have ladders, and the smallest one pays bricks when the heap is too full. One pass handles every climb, and the heap never holds more climbs than there are ladders.',
}

const frameBeats = (phase, frames, title) => frames
  .filter(frame => frame.phase === phase)
  .map(frame => ({ title, narration: `${PHASE_REASON[phase]} ${frame.message}`, step: frame }))

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = TRACE_SCENE_PHASE[scene.id]
  if (phase) {
    const beats = frameBeats(phase, run.frames, scene.title)
    if (beats.length) return beats
    return [{ title: scene.title, narration: `This input never reaches the ${phase} phase, so there is nothing to show here. ${PHASE_REASON[phase]}`, step: null }]
  }
  if (SCENE_TEXT[scene.id]) return [{ title: scene.title, narration: SCENE_TEXT[scene.id], step: null }]
  // Walkthrough (algorithm-trace) and any unknown scene: every frame is one beat.
  return run.frames.map(frame => ({ title: scene.title, narration: frame.message, step: frame }))
}

