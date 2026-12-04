// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, phases } from './algorithm.js'

// Authored teaching inputs. None is copied from a problem statement.
export const edgeExamples = {
  odd: [5, 10, 20],
  zeros: [0, 0, 0, 0],
  missing: [1, 3, 6, 8],
  duplicates: [1, 1, 2, 2],
  unsorted: [8, 4, 2, 1],
  chain: [2, 4, 4, 8],
}

// Each edge scene names the example it uses.
export const EDGE_SCENES = {
  'edge-odd-length': { key: 'odd', text: 'Every original value uses two slots in the doubled array. An odd length leaves one slot without a partner, so the check fails before any matching starts.' },
  'edge-zero-pair': { key: 'zeros', text: 'Zero is its own double, so each original zero needs two separate zeros. Each match must lower the count of zero by two, not by one.' },
  'edge-missing-double': { key: 'missing', text: 'The smallest value 1 needs a 2 to pair with, and 2 is not in the input. One failed partner rejects the whole candidate.' },
  'edge-duplicates': { key: 'duplicates', text: 'Two copies of 1 each take one copy of 2. Both copies of 1 are originals, and the doubles are used up.' },
  'edge-unsorted': { key: 'unsorted', text: 'The input is not in order, so the method sorts a copy first. Then 1 takes 2, and 4 takes 8, leaving the originals in sorted order.' },
  'edge-smallest-first': { key: 'chain', text: 'The smallest unmatched value cannot be a double, because its half would be smaller and already handled. So 2 is an original and takes one 4, and the remaining 4 takes 8.' },
}

// Answer for an edge scene, computed from the solver's trace so the text cannot drift from the code.
export function edgeAnswer(sceneId) {
  return buildTrace(edgeExamples[EDGE_SCENES[sceneId].key]).result
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 20 whole numbers, each from 0 to 100. The output is the array of originals, or an empty array when no original array exists.',
  'pair-rule': 'The doubled array is built from pairs: each original x contributes x and 2x. Every value in the input must therefore be matched with a partner exactly twice as large. The task is to find which values play the original role.',
  'smallest-rule': 'Take the smallest remaining value v. Its half would be smaller and already handled, so v cannot be a double of anything left. Therefore v must be an original, and 2v must still be present.',
  'intuition-count': 'Count how many times each value occurs first. Matching then only lowers those counts, so no value has to be searched for again. A map keeps each count in constant time.',
  'intuition-smallest': 'Working upward from the smallest value means each step only looks for a partner at or above itself. That partner, 2v, is never smaller than v, so it cannot have been needed by an earlier value.',
  'intuition-pairing': 'Each match uses one copy of v and one copy of 2v. Once those are removed, the remaining values must still form a doubled array, so the same rule repeats.',
  'alt-subsets': 'One option tries every half-sized subset as the originals and checks whether their doubles complete the input. It is correct, but the number of subsets grows exponentially with the length.',
  'alt-largest': 'Another option starts from the largest value, which must be a double, and halves it. This needs a check that each half exists and is still available, which is as much bookkeeping as the sorted method.',
  'alt-sorted': 'Sorting and then matching from the smallest value takes one pass over the sorted values with constant-time count lookups. The sort is the most expensive step.',
  'chosen-strategy': 'Use a count map and the sorted order. Process values from smallest to largest; for each remaining value, consume one copy of it and one copy of its double. A missing double ends the search with an empty answer.',
}

const sentence = text => (!text ? '' : /[.!?]$/.test(text) ? text : `${text}.`)

// Narration for one implementation frame: its message, the phase purpose, and the counts left after it.
function traceNarration(step) {
  const purpose = phases.find(phase => phase.id === step.phase)?.description ?? ''
  const counts = step.snapshot.counts.map(([value, count]) => `${value}×${count}`).join(', ') || 'none'
  return [sentence(step.message), sentence(purpose), sentence(`Counts left: ${counts}`)].join(' ')
}

const TRACE_PHASES = new Set(phases.map(phase => phase.id))

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (TRACE_PHASES.has(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: traceNarration(step), step }))
    return [{ title: scene.title, narration: `No ${scene.title.toLowerCase()} frame runs for this input. The earlier checks decided the answer before this phase.` }]
  }
  if (EDGE_SCENES[scene.id]) {
    const answer = edgeAnswer(scene.id)
    return [{ title: scene.title, narration: `${EDGE_SCENES[scene.id].text} The answer is ${JSON.stringify(answer)}.` }]
  }
  if (scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: `For the current input, the answer is ${JSON.stringify(run?.result ?? [])}. An empty array means no doubled array can be formed from these values.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
