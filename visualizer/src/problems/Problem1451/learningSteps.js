// Fixed edge-case inputs. Each one is shown by its own requirement scene, and the test checks the answer it states.
const largest = Array.from({ length: 50 }, (_, k) => 'a'.repeat(50 - k)).join(' ')
const largestSorted = Array.from({ length: 50 }, (_, k) => 'a'.repeat(k + 1)).join(' ')

export const EDGE_CASES = [
  { id: 'edge-single-word', input: 'lantern', answer: 'Lantern', stated: 'Lantern',
    narration: 'A sentence with one word has nothing to compare, so the scan never runs. The word is still lowercased and then capitalized, which gives "Lantern".' },
  { id: 'edge-tied-lengths', input: 'bee ant owl cow', answer: 'Bee ant owl cow', stated: 'Bee ant owl cow',
    narration: 'Every word has length 3, so no word is ever longer than the one it meets and nothing moves. The only change is the capital letter, which gives "Bee ant owl cow".' },
  { id: 'edge-tie-after-earlier', input: 'hi yes ok', answer: 'Hi ok yes', stated: 'Hi ok yes',
    narration: 'When ok is picked up, yes is longer and slides right, but hi has the same length as ok and stops the scan. The result is "Hi ok yes", so ok stays after hi and before yes.' },
  { id: 'edge-shortest-last', input: 'almond tree apple fig', answer: 'Fig tree apple almond', stated: 'Fig tree apple almond',
    narration: 'The last word is the shortest, so it must pass every longer word on its way to the front. The sentence becomes "Fig tree apple almond" after the first word is capitalized.' },
  { id: 'edge-already-ordered', input: 'a bb ccc dddd', answer: 'A bb ccc dddd', stated: 'A bb ccc dddd',
    narration: 'Each word is at least as long as the word before it, so every comparison stops immediately and nothing shifts. The output is "A bb ccc dddd", changed only by its capital letter.' },
  { id: 'edge-reverse-ordered', input: 'dddd ccc bb a', answer: 'A bb ccc dddd', stated: 'A bb ccc dddd',
    narration: 'Each word is shorter than every word before it, so each new word slides all the way to the front. The final order is "A bb ccc dddd".' },
  { id: 'edge-repeated-values', input: 'tree ant tree ant', answer: 'Ant ant tree tree', stated: 'Ant ant tree tree',
    narration: 'Repeated words are compared only by length, like any other words. Both copies of ant come before both copies of tree, so the result is "Ant ant tree tree".' },
  { id: 'edge-mixed-case', input: 'Zebra Ox Apple', answer: 'Ox zebra apple', stated: 'Ox zebra apple',
    narration: 'Words are lowercased first, so Zebra and Apple are compared only by their lengths, and the capitals in the input do not affect the order. Only the first word of the result is capitalized, giving "Ox zebra apple".' },
  { id: 'edge-largest-input', input: largest, answer: `A${largestSorted.slice(1)}`, stated: 'A aa aaa',
    narration: 'This is the largest allowed sentence: 50 words whose lengths run from 50 down to 1. Every new word slides to the front, and the result starts with "A aa aaa" and ends with the 50-letter word.' },
]

const EDGE_BY_ID = Object.fromEntries(EDGE_CASES.map(edge => [edge.id, edge]))

// Implementation scenes: one per trace operation. Each draws its beats from the frames with the same phase.
const IMPLEMENTATION = {
  split: 'Split the sentence on spaces and lowercase each word. The array now holds the words that will be moved.',
  pick: 'Take the next word out of its slot, which leaves a hole. The loop now looks for the hole\'s correct place.',
  compare: 'Look at the word just left of the hole and compare lengths.',
  shift: 'The longer word moves one place right into the hole, and the hole moves left.',
  insert: 'No longer word is left of the hole, so the picked word is written into it.',
  capitalize: 'Only the first word gets an uppercase first letter.',
}

const TEXT = {
  'input-output': 'The input is one sentence of 1 to 50 words, each made of letters with single spaces between them. The output is the same words reordered by length, with the first letter capitalized.',
  'expected-output': 'Shorter words come first, and words of equal length keep the order they had in the sentence. The strip below shows the answer for the example.',
  'why-length-only': 'Length is the only thing the order depends on, so every decision compares how many letters two words have. Lowercasing comes first only so that case never affects the output, and it does not change any length.',
  'why-sorted-prefix': 'Before each move, the words to the left of the picked word are already sorted by length. That means the picked word only has to find its place, not reorder the whole sentence.',
  'why-stable-ties': 'A word moves only when the word before it is strictly longer. Equal lengths never trigger a move, so words of the same length keep the order they had.',
  'alt-selection': 'A brute force approach repeatedly scans the remaining words for the shortest one and places it next. It always makes about w squared over two comparisons, even when the sentence is already in order.',
  'alt-library-sort': 'Many languages offer a stable sort with a key function, which sorts by length in roughly w log w time. It is the fastest realistic choice for big inputs, but it hides the steps, so there would be nothing to show.',
  'alt-length-buckets': 'Each word can be dropped into a bucket for its length, scanning the words in their original order, and the buckets are then read from shortest to longest. This runs in about w plus 50 time and keeps ties in order, but it needs a bucket for every length.',
  'choice-insertion': 'Insertion sort is stable by construction, needs only the words array, and shows each move one at a time. With at most 50 words its quadratic cost is small, and it finishes early on input that is already partly ordered.',
}

export function getLearningSteps({ scene, run }) {
  const edge = EDGE_BY_ID[scene.id]
  if (edge) return [{ title: scene.title, narration: edge.narration }]
  if (IMPLEMENTATION[scene.id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${IMPLEMENTATION[scene.id]} ${step.message}`, step }))
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }]
  return []
}

