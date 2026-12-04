// Pure narration for the guided story. No JSX here, so the beats can be tested in node.

// Authored example inputs (not taken from any statement). Shown in the input picker.
export const EXAMPLES = [
  '{"slots":[3,0,2],"cars":[3,2,1,3,3,1,3]}',
  '{"slots":[0,3,0],"cars":[2,2,2,2]}',
  '{"slots":[2,2,2],"cars":[1,1,1,2,2,3,3,3]}',
  '{"slots":[0,1,2],"cars":[2,3,3,1,2]}',
  '{"slots":[1,1,1],"cars":[3,1,2,3,1,2,3]}',
  '{"slots":[9,9,9],"cars":[1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3]}',
]

// Edge inputs used by the requirement scenes.
export const EDGE_EXAMPLES = {
  'edge-no-slots': '{"slots":[0,0,0],"cars":[2,3]}',
  'edge-other-type-unused': '{"slots":[2,0,0],"cars":[3,3,2]}',
  'edge-exact-small': '{"slots":[0,0,1],"cars":[3,3]}',
}

// Implementation scenes: each one draws the trace frames of one phase.
const IMPL_PHASE = {
  'impl-start': 'start',
  'impl-check': 'check',
  'impl-accept': 'accept',
  'impl-reject': 'reject',
  'impl-done': 'done',
}

const IMPL_EXTRA = {
  start: 'Each counter is a separate number, so a request never has to look at the other two.',
  check: 'The check compares that one number with zero.',
  accept: 'The answer is true and only this counter changed.',
  reject: 'Nothing is subtracted, so a later request of another type can still use its own counter.',
  done: "Each answer came from one check against its own type's counter.",
}

// Shown when an input never reaches a phase, so the scene still explains what the phase would do.
const NO_FRAME = {
  start: 'Every input begins by loading the three counters, so this step always runs. It is absent here only because the trace has no frame for it.',
  check: 'No request is checked in this input. Each request would read only the counter for its own type.',
  accept: 'No request in this input finds room in its type, so no accept step runs. An accepted request would subtract one from its own counter.',
  reject: 'No request in this input finds its type full, so no reject step runs. Try a lot with zero capacity for a type to see this branch.',
  done: 'Every input ends by returning the answers in request order. This trace has no frame for that step.',
}

const TEXT = {
  'problem-input-output': 'You get the free slots for three car types: big, medium and small. The input then lists a sequence of car requests, each one of those types. For every request, return true if it parked and false if its type was full.',
  'problem-answer': 'The output has one boolean per request, in the same order the requests arrive. Each answer depends only on the capacities and the requests before it. Nothing is returned about the lot as a whole.',
  'req-capacity-per-type': 'Each car type has its own fixed capacity. A big-car slot cannot be used by a medium or small car. Three separate numbers are the whole state the problem needs.',
  'req-exact-type-only': 'A request looks only at the counter for its own type. Other counters are not consulted, even when they still have room. This rule is what keeps the three types apart.',
  'req-accept-takes-one': 'An accepted request uses exactly one slot from its own type. That counter goes down by one, and no other counter moves. The answer for that request is true.',
  'req-reject-changes-nothing': 'When a type is full, the request returns false. A rejected request takes no slot, so every counter keeps its value. A later request can still use whatever space remains.',
  'req-answer-order': 'Requests of different types can interleave, but the answers come back in request order. The i-th answer always belongs to the i-th request. Ordering is therefore a matter of output, not of the counting.',
  'edge-no-slots': 'Some lots start with zero slots for every type. Every request then returns false, and no counter ever goes below zero. This checks that the test happens before any subtraction.',
  'edge-other-type-unused': 'Suppose big slots are free but a small car arrives and the small counter is zero. The answer is false, because a big slot cannot hold a small car. Solutions that pool all slots together fail this case.',
  'edge-exact-small': 'A small counter with exactly one slot accepts the first small car and rejects the second. The counter reaches zero and stays there. This checks the boundary between taking the last slot and being full.',
  'intuition-three-counters': 'The state is small: three numbers, one for each type. Each request needs only the number for its own type. Once that is clear, the solution is a direct lookup.',
  'intuition-decrement-on-accept': 'When a request is accepted, one subtraction records the parked car. The counter now shows how many cars of that type can still park. There is no need to keep a list of parked cars.',
  'intuition-reject-no-change': 'A full counter means the answer is false and nothing else happens. Because nothing is subtracted, the state stays valid for the next request. A rejection is therefore a read, not a write.',
  'alt-shared-total': 'A single total of free slots looks tempting. But a total of four could say yes to a big car when only small slots remain. That answers the wrong question, so this approach fails.',
  'alt-history-scan': 'Another approach stores every parked car and counts how many of its type are already parked. That is correct, but it does more work on each request. It also keeps history the problem does not need.',
  'alt-three-counters': 'Three counters keep exactly the state that matters. Each request does one comparison and at most one subtraction. This is the approach to compare the others against.',
  'selection-three-counters': 'Choose the three counters. Each request costs one comparison and at most one subtraction. The exact-type rule and the rejection rule both follow directly from keeping the counters separate.',
}

export function implNarration(frame) {
  return `${frame.message} ${IMPL_EXTRA[frame.phase]}`
}

// One or more beats for a scene. Implementation scenes take their beats from the trace frames of one phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPL_PHASE[scene.id]
  if (phase) {
    const frames = run.frames.filter(f => f.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: NO_FRAME[phase] ?? `No ${phase} step runs for this input.` }]
    return frames.map(frame => ({ title: scene.title, narration: implNarration(frame), step: frame }))
  }
  const text = TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration: text }]
}
