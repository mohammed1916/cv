// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs (written for this lesson, not copied from any statement). At most six.
export const edgeExamples = {
  single: 'z',
  noRepeat: 'abcdef',
  threePositions: 'bcb',
  manyTriples: 'aaaaa',
  repeatedMiddle: 'aabaa',
  severalPairs: 'abcba',
}

// Each edge-case scene shows one of the examples above.
export const EDGE_SCENE_EXAMPLES = {
  'edge-single-letter': 'single',
  'edge-no-repeat': 'noRepeat',
  'edge-three-positions': 'threePositions',
  'edge-many-triples': 'manyTriples',
  'edge-repeated-middle': 'repeatedMiddle',
  'edge-several-pairs': 'severalPairs',
}

export function solveExample(text) {
  return buildTrace(parseInput(text))
}

const answerOf = key => solveExample(edgeExamples[key]).result

const EDGE_TEXT = {
  'edge-many-triples': () => {
    const s = edgeExamples.manyTriples
    return `"${s}" has many index triples that spell aaa, because every choice of three positions reads the same. Only distinct palindromes are counted, so those triples add just one. The answer is ${answerOf('manyTriples')}.`
  },
  'edge-no-repeat': () => {
    const s = edgeExamples.noRepeat
    return `In "${s}" every letter appears once, so no letter can be both ends of a palindrome. Without a repeated outer letter there is nothing to count. The answer is ${answerOf('noRepeat')}.`
  },
  'edge-three-positions': () => {
    const s = edgeExamples.threePositions
    return `"${s}" has exactly three positions, and they spell b, c, b. That single triple is the only palindrome. The answer is ${answerOf('threePositions')}.`
  },
  'edge-single-letter': () => {
    const s = edgeExamples.single
    return `"${s}" has one letter, so no outer pair can exist. A palindrome of length three needs two separate positions for its outer letters. The answer is ${answerOf('single')}.`
  },
  'edge-repeated-middle': () => {
    const s = edgeExamples.repeatedMiddle
    return `In "${s}", the letter a sits at both ends and a letter a also lies between them. The distinct middle letters are a and b, and a counts once even though it appears twice inside. The answer is ${answerOf('repeatedMiddle')}.`
  },
  'edge-several-pairs': () => {
    const s = edgeExamples.severalPairs
    return `"${s}" has several outer pairs: a at positions 0 and 4, and b at positions 1 and 3. Their distinct middle letters add up across all letters. The answer is ${answerOf('severalPairs')}.`
  },
  'edge-invalid-input': () => 'The parser accepts only one to thirty lowercase letters and rejects anything else before any step runs. The problem is only defined for strings in that range.',
}

const TEXT = {
  'input-output': 'The input is a string of one to thirty lowercase letters. The output is how many distinct palindromes of length three appear as subsequences.',
  'expected-answer': 'The answer is one number for the current string. It depends only on which letters repeat and what sits between their outer occurrences.',
  'outer-pair-rule': 'A palindrome of length three has the form x y x, with the same letter at both ends. Only the outermost occurrences of x matter, because they give the widest window for a middle letter.',
  'outer-pair': 'Pick a letter x that appears at least twice. Its first and last occurrences are the outer pair, and any palindrome x y x must start and end at positions that fall within that pair.',
  'middle-window': 'Between the outer pair lies a window of letters. Any letter y in that window can be the middle, because the subsequence x, y, x keeps positions in order.',
  'distinct-middles': 'Several positions can hold the same middle letter, but they spell the same palindrome. So each distinct letter in the window counts once, no matter how often it appears.',
  'enumerate-triples': 'Checking every index triple is simple and correct, but it takes time proportional to the cube of the string length. It is too slow to be the main idea for the largest inputs.',
  'letter-triples': 'Trying each of the 26 letters as the outer letter and each letter as the middle means 26 times 26 candidates. For each candidate, a scan finds whether it fits as a subsequence.',
  'first-last-window': 'For each letter, the first and last occurrence give the widest possible window. Counting the distinct letters in that window gives the answer for that outer letter in one scan.',
  'chosen-strategy': 'Use the first and last occurrence of each letter, count the distinct letters between them, and add the counts. There are 26 letters, so the work stays small.',
}

// Narration for one trace frame of the letters phase. Two sentences, drawn from the frame's own fields.
function narrateLetter(step) {
  const { letter: x, first, last, inside, total } = step
  if (first === -1) return `${x} does not appear in the string, so it cannot be an outer letter. The total stays at ${total}.`
  if (last - first < 2) {
    const reason = first === last ? `${x} occurs only once, so it has no outer pair.` : `The two ${x} letters are adjacent, so no letter sits between them.`
    return `${reason} The total stays at ${total}.`
  }
  const middles = inside.length ? inside.join(', ') : 'none'
  return `The outer pair ${x} at ${first} and ${last} encloses these distinct letters: ${middles}. Each one forms a palindrome ${x}, middle, ${x}, so the total is now ${total}.`
}

function narrateFrame(step) {
  if (step.phase === 'done') return `All 26 letters have been checked. The answer is ${step.total}, the number of distinct palindromes of length three.`
  return narrateLetter(step)
}

// One beat per trace frame for the implementation scenes; a text beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'letters' || scene.id === 'done') {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  if (EDGE_TEXT[scene.id]) return [{ title: scene.title, narration: EDGE_TEXT[scene.id]() }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
