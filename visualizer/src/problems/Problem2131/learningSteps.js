// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
// Each entry names the scene-level lesson it demonstrates and the answer the trace must produce.
export const edgeExamples = {
  lone: { words: ['aa'], result: 2 },
  unmatched: { words: ['ab', 'cd'], result: 0 },
  mirror: { words: ['ab', 'ba', 'cd'], result: 4 },
  limited: { words: ['ab', 'ab', 'ba'], result: 4 },
  threeSymmetric: { words: ['aa', 'bb', 'cc'], result: 2 },
  repeated: { words: ['bb', 'bb', 'bb', 'bb', 'bb'], result: 10 },
}

// Each edge-case scene: the example it uses and the narration for the lesson it teaches.
const EDGE = {
  'edge-single-word': { example: 'lone', text: 'A single symmetric word such as aa reads the same both ways, so it can stand alone. With nothing to pair it with, it can still sit in the center.' },
  'edge-unmatched': { example: 'unmatched', text: 'The word cd has no partner dc in the list, so it cannot be placed on the opposite side of any copy. Unmatched nonsymmetric words contribute nothing to the length.' },
  'edge-mirror-pair': { example: 'mirror', text: 'The word ab pairs with ba, one on each side of the palindrome. The matched pair adds four letters, and the unmatched word cd is ignored.' },
  'edge-limited-mirror': { example: 'limited', text: 'Two copies of ab can only be matched against one copy of ba. The smaller side sets the number of pairs, so only one pair is formed.' },
  'edge-lone-center': { example: 'lone', text: 'After the outer pairs are placed, one leftover symmetric word may go in the middle. That middle word adds two letters, and it is the only word allowed there.' },
  'edge-two-odd-symmetric': { example: 'threeSymmetric', text: 'Three symmetric words each appear once, so each has an odd count. Only one of them can take the center, so the total is two letters, not six.' },
  'edge-repeated-symmetric': { example: 'repeated', text: 'Five copies of bb form two outer pairs, which add eight letters. The fifth copy is left over and takes the center, which adds two more.' },
  'edge-empty-input': { example: null, text: 'The problem needs at least one word, and the visualizer rejects an empty list before any step runs. There is no palindrome to build from nothing.' },
}

// The authored example key an edge-case scene uses, or null when the scene has no example.
export function edgeExampleFor(sceneId) {
  return EDGE[sceneId]?.example ?? null
}

const TEXT = {
  'input-output': 'The input is a list of two-letter words, each made of lowercase letters, with 1 to 40 words. The output is the length of the longest palindrome you can build by placing some of those words side by side.',
  'expected-answer': 'The answer is a single number: the total number of letters in the palindrome. Each word you use contributes two letters, so the answer is always even.',
  'pairs-rule': 'A word xy can sit on one side of the palindrome if a copy of yx sits on the mirror-image side. Two such words together add four letters. A word that is its own reverse, such as aa, can pair with another copy of itself.',
  'mirror-idea': 'Think of a palindrome as words facing each other across the middle. Each word needs a partner that is its reverse, so ab faces ba. Pairs grow outward from the center.',
  'count-first': 'Each distinct word can be matched only as many times as its partner occurs. Counting every word first tells you how many matches are possible. Pairing then becomes a lookup.',
  'center-once': 'Only one word can sit at the exact middle of the palindrome. Any symmetric word with an odd count can offer one copy there. Once the middle is taken, the rest must pair up.',
  'try-orders': 'One approach is to try every order of the words and check each one for a palindrome. It is correct, but the number of orders grows so fast that it is only practical for a handful of words.',
  'pairwise-search': 'Another approach is to compare each word with every other word to find its mirror. This avoids the orders, but it repeats the same comparisons many times for large lists.',
  'count-and-pair': 'Count the words in a map, then handle each word and its reverse together in one pass. Each count gives the number of matched pairs directly, so no word is compared twice.',
  'chosen-strategy': 'Count the words in a map, pair each word with its reverse using the counts, and add one center word when one is left over. Each word is read once, so the work is linear in the list length.',
}

const IMPLEMENTATION = {
  count: { phase: 'count', why: 'Each word’s count must be known before any pairing starts.' },
  pair: { phase: 'pair', why: 'A nonsymmetric word adds one pair for each match with its reverse, limited by the smaller count.' },
  double: { phase: 'double', why: 'A symmetric word pairs with its own copies, and one odd leftover is kept for the center.' },
  done: { phase: 'done', why: 'The total is the sum of all matched pairs, plus two if a center word is available.' },
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const edge = EDGE[scene.id]
  if (edge) {
    const example = edge.example ? edgeExamples[edge.example] : null
    const answer = example ? ` For ${example.words.join(', ')}, the answer is ${buildTrace({ words: example.words }).result}.` : ''
    return [{ title: scene.title, narration: `${edge.text}${answer}` }]
  }
  const stage = IMPLEMENTATION[scene.id]
  if (stage) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.kind === stage.phase || frame.phase === stage.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${stage.why} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${stage.why} This input has no step in this phase.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
