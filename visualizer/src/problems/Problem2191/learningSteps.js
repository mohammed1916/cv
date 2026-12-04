// Scene-to-beat mapping for the guided story. Pure JS, no JSX, so the node test can import it directly.

// Authored teaching inputs. They are invented for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  identity: { mapping: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], nums: [789, 456, 123] },
  zeroDigit: { mapping: [1, 2, 3, 4, 5, 6, 7, 8, 9, 0], nums: [0, 10, 5] },
  equalMapped: { mapping: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], nums: [5, 0, 7] },
  repeated: { mapping: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0], nums: [4, 4, 40] },
  leadingZero: { mapping: [9, 0, 2, 3, 4, 5, 6, 2, 8, 7], nums: [17, 3] },
  single: { mapping: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0], nums: [99999] },
}

// Scene id -> the trace phase whose frames it displays.
const IMPLEMENTATION = { 'map-digits': 'map', 'sort-order': 'sort', 'return-result': 'done' }

const TEXT = {
  'input-output': 'The input is a digit mapping of ten entries and a list of numbers. The output is the same numbers, in a new order. Each number keeps its identity, only its position changes.',
  'expected-answer': 'The answer is the list reordered by each number’s mapped value. Two numbers with the same mapped value keep the order they had in the input.',
  'mapping-rule': 'To find a number’s mapped value, replace each decimal digit d with mapping[d], then read the result as a number. The number 10 with mapping[1] = 2 and mapping[0] = 1 becomes 21. The ordering uses these mapped values, not the original numbers.',
  'edge-identity': 'When the mapping sends every digit to itself, mapped values equal the original numbers. The result is ordinary ascending sorting. This checks that the mapping is applied and not assumed.',
  'edge-zero-digit': 'Zero is a digit like any other. Here mapping[0] = 1, so the number 0 maps to 1, and the number 10 maps to 21. A zero must be replaced, never treated as an empty string.',
  'edge-equal-mapped': 'When every digit maps to 0, all numbers have mapped value 0. Every pair ties, so the original order is the answer. The numbers 5, 0, and 7 stay in that order.',
  'edge-repeated': 'The list may contain the same number more than once. Each occurrence is a separate item with its own index. Equal numbers have equal mapped values, so they stay together in their original order.',
  'edge-leading-zero': 'A mapping can send a leading digit to 0. Here 17 maps to the digits 0 and 2, which reads as 2 and not as a two-digit number. The mapped value 2 is smaller than 3, so 17 comes before 3.',
  'edge-reordered': 'The new order can differ from the usual numeric order. The numbers 17 and 3 are out of numeric order after mapping, which is the whole point of the problem. The sort compares mapped values, not the original numbers.',
  'edge-single-number': 'A list with one number has nothing to compare. The mapped value is still computed, but the output is that single number. This is the smallest valid input.',
  'edge-largest': 'The largest allowed number is 99999, with five digits. Each digit is replaced in turn, and here every digit maps to 0, so the mapped value is 0. The same digit-by-digit rule applies to every length up to five.',
  'intuition-keys': 'The problem asks for a new order, which is what sorting does once each item has a key. The key here is the mapped value. Sorting by that key puts smaller mapped values first.',
  'intuition-ties': 'When two keys are equal, the sort needs a rule. The problem says equal mapped values keep their original order. Carrying the original index with each item provides that rule.',
  'intuition-digit-by-digit': 'Mapping is a digit-by-digit substitution, so it can be done in one pass over the digits of each number. Each digit is looked up once in the ten-entry table. The cost depends on how many digits a number has.',
  'remap-in-comparator': 'A simple approach recomputes both mapped values inside every comparison. It is correct, but each number is mapped again every time it is compared. Sorting makes many comparisons, so the same work repeats.',
  'precomputed-keys': 'Mapping each number once and then sorting pairs of (mapped value, index) avoids repeated work. The index in the pair breaks ties. This costs one extra array but makes each comparison cheap.',
  'bucket-by-value': 'Mapped values are at most 99999, so one could place numbers into buckets by mapped value. It is correct but uses a large array of buckets for a small list. Sorting the keys is simpler for at most eight numbers.',
  'chosen-strategy': 'Map each number once, pair its mapped value with its index, then sort the pairs. The index makes ties stable. This is the clearest correct method for the input limits.',
  'map-digits': 'This step computes the mapped value of each number once. Each digit is replaced by its entry in the mapping. The result is stored beside the original number.',
  'sort-order': 'This step orders the items by mapped value. Equal mapped values are ordered by original index. The output is the list of original numbers in that order.',
  'return-result': 'The final step reads the numbers in sorted order. Each number is taken from its original value, not from its mapped value. The reordered list is the answer.',
}

// Beats for every scene. Implementation scenes draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase && run) {
    const steps = run.frames.filter(frame => frame.kind === phase || frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
