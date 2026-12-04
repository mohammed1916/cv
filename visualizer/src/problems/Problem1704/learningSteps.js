// Narration and edge examples for the guided story. Pure JS: every picture and beat comes from a real trace run.
import { buildTrace, parseInput } from './algorithm.js'

const VOWELS = 'aeiouAEIOU'

// Authored edge inputs, one per edge scene. Each is letters only with an even length.
export const edgeExamples = {
  'edge-smallest-pair': 'ua',
  'edge-only-consonants': 'zqxpwk',
  'edge-different-totals': 'ayxzoe',
  'edge-all-vowels': 'AEIOUaei',
}

// Other authored inputs used by the intuition scenes.
export const intuitionExamples = {
  'same-count-not-same-letters': 'pear',
  'vowels-both-cases': 'OoXx',
}

export const examplesUsed = [...Object.values(edgeExamples), ...Object.values(intuitionExamples)]

// Builds the trace for an authored input string.
export function runFor(text) {
  return buildTrace(parseInput(JSON.stringify(text)))
}

const IMPLEMENTATION_PHASES = { split: 'split', left: 'left', right: 'right', done: 'done' }

const TEXT = {
  'input-output': 'You receive a string with an even number of letters. Cut it into two halves of equal length, called a and b. The answer is true when a and b hold the same number of vowels, and false otherwise.',
  'expected-output': 'The output is a single true or false. Count the vowels on each side of the middle, then report whether the two counts match. The letters themselves never appear in the answer.',
  'even-length': 'The length is always even, so the middle falls exactly between two characters. Each half has half the length of the string. An odd length would leave the halves unequal, so the parser rejects it.',
  'split-middle': 'The middle index is half the length, so the left half covers the first positions and the right half covers the rest. Every character belongs to exactly one half. Neither half can borrow a character from the other.',
  'vowels-both-cases': 'Vowels are a, e, i, o and u, and their capital forms count too. The string can mix cases, so each character is checked against all ten vowel letters. An uppercase O counts the same as a lowercase o.',
  'vowel-totals-only': 'Only the number of vowels in each half matters, not which vowels they are or where they sit. Two halves can share no letters at all and still be alike. Consonants never change the result.',
  'edge-smallest-pair': 'The shortest valid input has two characters, one in each half. For ua, the left half u holds one vowel and the right half a holds one vowel. The counts match, so the answer is true.',
  'edge-only-consonants': 'When neither half contains a vowel, both counts are zero. Zero equals zero, so the halves are alike. For zqxpwk the answer is true even though no vowel appears anywhere.',
  'edge-different-totals': 'Here the left half ayx holds one vowel and the right half zoe holds two. The totals differ, so the answer is false. One extra vowel on a single side is enough to break the match.',
  'edge-all-vowels': 'Every character is a vowel, so each half counts all of its own letters. For AEIOUaei the left half AEIO gives four and the right half Uaei gives four. Capital and lowercase vowels both count, so the answer is true.',
  'count-each-half': 'Count the vowels in the left half, then separately count the vowels in the right half. Each count is one number you can keep while you scan. Only after both counts exist can you compare them.',
  'compare-totals': 'Once both totals are known, the question is whether they are equal. Equal totals mean the halves are alike, and any difference means they are not. Nothing else about the letters is needed.',
  'same-count-not-same-letters': 'Two halves can hold different letters and still contain the same number of vowels. For pear, the halves pe and ar each hold one vowel, so the answer is true even though the letters differ.',
  'two-counters': 'Scan the left half and keep one counter, then scan the right half and keep a second counter. Each character is read once. The comparison happens at the end, when both counters are final.',
  'running-difference': 'Use a single running balance instead: add one for each left vowel and subtract one for each right vowel. The halves are alike exactly when the balance ends at zero. It also uses constant extra space.',
  'store-then-compare': 'Collect the vowels of each half into its own list, then compare the list lengths. The answer is the same, but the lists grow with the string. It is correct, yet it uses more memory than two counters.',
  'chosen-strategy': 'Use two counters, one per half, and compare them at the end. Each character is read once, the extra space is constant, and no list of vowels is stored. The running balance gives the same answer, but two named counts are easier to follow.',
}

// Implementation beats: one per trace frame of the scene's phase, so each beat matches a frame exactly.
function implementationBeats(scene, run) {
  const phase = IMPLEMENTATION_PHASES[scene.id]
  return run.frames.filter(frame => frame.phase === phase).map(step => ({ title: scene.title, narration: narrateFrame(step, run), step }))
}

function narrateFrame(step, run) {
  const { snapshot, index } = step
  if (step.phase === 'split') return `The string is cut at its middle into two halves of equal length. Both counters start at zero before any character is read. ${step.message}`
  if (step.phase === 'left') {
    const ch = run.input[index]
    return `Index ${index} holds ${ch}. ${VOWELS.includes(ch) ? 'It is a vowel, so the left counter goes up.' : 'It is not a vowel, so the left counter stays where it is.'} The left count is now ${snapshot.a}.`
  }
  if (step.phase === 'right') {
    const ch = run.input[index]
    return `Index ${index} holds ${ch}. ${VOWELS.includes(ch) ? 'It is a vowel, so the right counter goes up.' : 'It is not a vowel, so the right counter stays where it is.'} The right count is now ${snapshot.b}.`
  }
  return `The left count is ${snapshot.a} and the right count is ${snapshot.b}. ${step.result ? 'They match, so the halves are alike and the answer is true.' : 'They differ, so the halves are not alike and the answer is false.'} The walkthrough ends here.`
}

export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASES[scene.id]) return run ? implementationBeats(scene, run) : []
  if (edgeExamples[scene.id]) {
    const edge = runFor(edgeExamples[scene.id])
    const [a, b] = [edge.frames.at(-1).snapshot.a, edge.frames.at(-1).snapshot.b]
    return [{ title: scene.title, narration: `${TEXT[scene.id]} The counts are ${a} and ${b}.`, run: edge }]
  }
  const text = TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration: text }]
}
