// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [7],
  coprime: [5, 8, 9],
  ones: [1, 1, 6],
  repeated: [4, 4, 4],
  cascade: [2, 3, 6],
  nonAdjacent: [4, 3, 4],
}

// Expected final arrays for the edge examples. The test checks these against the trace.
export const edgeResults = {
  single: [7],
  coprime: [5, 8, 9],
  ones: [1, 1, 6],
  repeated: [4],
  cascade: [6],
  nonAdjacent: [4, 3, 4],
}

const EDGE_SCENES = {
  'edge-single-value': { example: 'single', text: 'A single value has no neighbor, so there is no pair to merge. The answer is the same one-element array. The loop only pushes that value once.' },
  'edge-coprime': { example: 'coprime', text: 'Every neighbor pair here has a gcd of 1: 5 and 8 share nothing, and neither do 8 and 9. No merge happens, so the array comes back unchanged.' },
  'edge-ones': { example: 'ones', text: 'The value 1 shares no factor greater than 1 with any number, so gcd(1, x) is always 1. Both 1s stay, and 6 stays beside them.' },
  'edge-repeated': { example: 'repeated', text: 'Two equal values have gcd equal to themselves, so they merge. The lcm of equal values is the value itself, so the three 4s collapse to one 4.' },
  'edge-cascade': { example: 'cascade', text: 'The 3 and 6 merge into 6, which then sits next to the 2. The 2 and the new 6 share a factor, so they merge too. The whole prefix collapses to one 6.' },
  'edge-non-adjacent': { example: 'nonAdjacent', text: 'The two 4s share a factor, but the 3 sits between them. Merges only happen between neighbors, so the 4s never meet and nothing changes.' },
  'edge-shared-lcm': { example: 'cascade', text: 'The 3 and 6 share the factor 3, so they merge into lcm 6 rather than a larger value. Each merge keeps every multiple of both inputs, so no information is lost.' },
  'edge-run': { example: 'repeated', text: 'A run of equal values collapses one neighbor at a time. Each merge keeps the same value, so the run ends as a single element.' },
}

const TEXT = {
  'input-output': 'The input is a list of 1 to 10 positive integers, each at most 60. The output is the array after every adjacent pair that shares a factor has been merged into its lcm.',
  'expected-answer': 'The answer does not depend on which legal merge happens first. Repeating merges until no adjacent pair shares a factor gives one fixed array.',
  'merge-rule': 'When two neighbors share a factor greater than 1, they are replaced by their least common multiple. The new value takes the place of both, so the array gets shorter by one.',
  'neighbor-pairs': 'Only adjacent values can merge. A value can only meet a new partner after its neighbor has changed, so the order of positions matters.',
  'settled-prefix': 'Scanning left to right, the part of the array already processed is settled: no adjacent pair in it shares a factor. Only the newest value can disturb that boundary.',
  'merge-exposes': 'The lcm of two merged values can share a factor with the element before them. That is why one merge may need to be followed by another, going backward.',
  'single-pass': 'One left-to-right pass merges the 3 and 6 in [2, 3, 6] into 6, leaving [2, 6]. The 2 and 6 still share a factor, so one pass does not reach the final answer.',
  'repeat-passes': 'Scanning again and again until a full pass makes no merge always works. It is correct, but each pass can rescan the whole array and the number of passes can grow.',
  'stack-backtrack': 'A stack keeps the settled prefix. Each incoming value merges with the top while they share a factor, so the boundary is checked again after each merge.',
  'chosen-stack': 'The stack approach is chosen because a merge only changes the top of the settled prefix. Each value is pushed once and popped at most once.',
}

const PHASE_OF = {
  'init-stack': 'start',
  'merge-pairs': 'merge',
  'push-value': 'push',
  'return-result': 'done',
}

const REASON = {
  start: 'The stack starts empty, so no value has been settled yet.',
  merge: 'Two neighbors share a factor, so they cannot both stay in the answer. The incoming value becomes their lcm and the old top is removed.',
  push: 'The value at the boundary no longer shares a factor with the top, so it is settled and pushed.',
  done: 'Every value has been processed and no adjacent pair in the stack shares a factor, so the stack is the answer.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${REASON[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: 'No adjacent pair shares a factor in this input, so this merge step does not run. The stack only grows by pushing.' }]
  }
  const edge = EDGE_SCENES[scene.id]
  if (edge) return [{ title: scene.title, narration: edge.text }]
  if (scene.id === 'expected-answer' && run) return [{ title: scene.title, narration: `For the current input the answer is ${run.result.join(', ')}. ${TEXT[scene.id]}` }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

