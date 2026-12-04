// Narration for each guided scene. Pure JS: no JSX here, so the node tests can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs. Each one isolates a single rule of the stream.
export const EDGE_EXAMPLES = {
  'edge-first-slot-late': { label: 'First slot arrives last', input: { n: 3, inserts: [[3, 'zz'], [2, 'yy'], [1, 'xx']] } },
  'edge-exact-order': { label: 'Ids arrive in order', input: { n: 3, inserts: [[1, 'ab'], [2, 'cd'], [3, 'ef']] } },
  'edge-single-slot': { label: 'One slot', input: { n: 1, inserts: [[1, 'q']] } },
  'edge-equal-values': { label: 'Repeated values', input: { n: 3, inserts: [[2, 'a'], [3, 'a'], [1, 'a']] } },
  'edge-no-inserts': { label: 'No inserts', input: { n: 2, inserts: [] } },
}

const TEXT = {
  'input-output': 'The stream is created with n, and insert(id, value) is called with ids from 1 to n in any order. Each call returns the values that can be released now, as one chunk. The output is the list of those chunks, one per insert call.',
  'expected-order': 'The released values, read chunk by chunk, must come out in id order: 1, then 2, then 3, and so on. A value that arrives early waits until every earlier id is present. Concatenating the chunks always gives the ordered stream.',
  'req-slot-per-id': 'Each id from 1 to n has exactly one slot, and a value is always stored at its own id. Arrival order never decides a slot. Given an id, the solver can reach its slot directly.',
  'req-one-chunk-per-insert': 'Every insert call returns exactly one chunk, possibly an empty one. A call that does not fill the pointer\'s slot returns an empty list. Chunks are never merged across insert calls.',
  'req-release-prefix': 'A released chunk starts at the pointer, the first id not yet released. It ends at the last id of the consecutive filled run. Filled slots past a gap are not released until the gap is filled.',
  'edge-first-slot-late': 'Ids 3 and 2 arrive first, but slot 1 is still empty, so the pointer cannot move and nothing is released. Both values wait in their own slots until the gap closes. When xx arrives at id 1, the pointer walks across all three filled slots and releases them as one chunk.',
  'edge-exact-order': 'Each id arrives just as the pointer reaches it, so every insert completes exactly one slot. The chunks are [ab], then [cd], then [ef]. The pointer never waits, and each value is released in the same insertion that stored it.',
  'edge-single-slot': 'With n equal to 1 there is one slot, and the only insertion fills the pointer\'s slot. The release loop reads that value, moves the pointer to 2, and stops because 2 is greater than n. The answer is one chunk containing q.',
  'edge-equal-values': 'Equal values do not confuse the solver, because slots are chosen by id and never searched by content. Ids 2 and 3 wait while id 1 is missing. When id 1 arrives, all three copies are released in id order.',
  'edge-no-inserts': 'With no insert calls the output is an empty list, and the release loop never runs. No slot is read or written. Every slot stays empty and the pointer stays at 1.',
  'intuition-slot-by-id': 'An id already says where a value belongs in the final order. Writing the value into that slot turns the ordering problem into a direct lookup. Arrival order stops mattering once the value is in place.',
  'intuition-pointer': 'A single pointer marks the first id that has not been released. Everything before it is already out, so no earlier slot needs to be looked at again. One number is enough to know what comes next.',
  'intuition-release-check': 'After each insert, the only question is whether the pointer\'s slot is filled. If it is, release it, move on, and ask again. The first empty slot is a gap, and nothing past it can leave yet.',
  'alt-rescan': 'Rescan from slot 1 after every insert and stop at the first gap. The result is correct, but the same filled prefix is read again on every call. With many inserts that repeats work the pointer already did.',
  'alt-min-heap': 'Keep the pending ids in a min-heap and pop while the smallest id is the next one needed. Each insert costs O(log n) work for the heap. It is correct, but it adds a heap where a plain array index already gives the order.',
  'alt-map-lookup': 'Store values in a map keyed by id and loop while the map has the next id. Each lookup takes about constant time, and the map needs no fixed length. The array with one pointer is just as simple here and avoids hashing.',
  'selection-pointer-array': 'Use an array of n + 1 slots and one pointer, then release a chunk after each insert. Each store is one assignment, and the pointer moves forward at most n times across all inserts. This is the approach implemented below.',
}

// Each implementation scene reads the trace frames of one phase.
const IMPLEMENTATION = {
  'impl-start': { phase: 'start', text: 'Create n + 1 slots so that an id can index its slot directly, with slot 0 unused. Set the pointer to 1 and the output to an empty list. Every slot starts empty, which means no value has arrived for it yet.' },
  'impl-store': { phase: 'store', text: 'Write the value into the slot named by its id, whatever order the ids arrive in. The pointer does not move on a store, because a new value only matters once the pointer reaches it.' },
  'impl-release': { phase: 'release', text: 'Starting at the pointer, move forward while the slot holds a value, and collect each value into this chunk. The first empty slot stops the run, so later ids wait behind that gap.' },
  'impl-done': { phase: 'done', text: 'The solver has now handled every insertion, and the output holds one chunk per insert call in arrival order. Each chunk is either empty or a run of consecutive ids that begins where the previous chunk ended.' },
}

export function edgeRun(sceneId) {
  const example = EDGE_EXAMPLES[sceneId]
  if (!example) return null
  return buildTrace(parseInput(JSON.stringify(example.input)))
}

export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) {
    if (!run) return []
    const { phase, text } = IMPLEMENTATION[scene.id]
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${frame.message} ${text}`, step: frame }))
  }
  if (EDGE_EXAMPLES[scene.id]) {
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
