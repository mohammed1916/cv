// Narration for the guided story. Pure JavaScript: every beat is built from the same trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Edge example inputs, chosen by hand. Each edge scene quotes the answer for its own input.
export const edgeInputs = {
  'edge-length-one': '1',
  'edge-repeats': '2',
  'edge-max-length': '50',
}

// Implementation scenes filter the trace frames by phase.
const FRAME_PHASE = { 'build-start': 'start', 'build-extend': 'extend', 'build-done': 'done' }

const edgeAnswer = id => buildTrace(parseInput(edgeInputs[id])).result

const TEXT = {
  'input-output': run => `The input is one integer n from 1 to 50, the length of the string. The output is how many strings of exactly that length use only a, e, i, o and u and are sorted. For this run n is ${run.input}, so the count is for strings with ${run.input} letters.`,
  'expected-count': run => `Every answer is one whole number. Length one gives five strings, one for each vowel. The count grows quickly, and this run's answer is ${run.result}.`,
  'req-alphabet': () => 'Only five letters may appear: a, e, i, o and u. Any other character makes the string invalid and it is not counted. So the whole job is choosing letters from a set of five.',
  'req-sorted': () => 'A string is sorted when no letter is followed by a letter that comes before it in the order a, e, i, o, u. Equal neighbours are allowed, so a letter may repeat. Only strings that never step back in this order are counted.',
  'edge-repeats': () => 'Repeats are allowed, so with length two the string aa counts, and so does ee. The string ou also counts because o comes before u. Do not count only strings whose letters are all different.',
  'edge-length-one': () => `With n = 1 there is no earlier letter to compare with, so every single vowel is sorted by itself. The answer is ${edgeAnswer('edge-length-one')}, one string for each vowel. Any correct method must return that value here.`,
  'edge-max-length': () => `At n = 50 the answer is large (${edgeAnswer('edge-max-length')} for this case) but still fits in an ordinary integer, so no big-number handling is needed. The table has only five columns, so the work grows with n and not with the number of strings. Listing every string would be far too slow.`,
  'req-count-only': () => 'We report only how many strings qualify, not the strings themselves. That lets us track counts per last letter instead of building each string. A count is all the answer needs.',
  'req-bounds': () => 'The parser accepts whole numbers from 1 to 50 and rejects anything else. A value of 0 or 51 gives an error instead of an answer. This keeps the trace small enough to show every row.',
  'req-distinct': () => 'Two strings are different when some position holds different letters. A sorted string is fixed by how many a, e, i, o and u it contains, so each choice of counts gives exactly one sorted string.',
  'last-vowel': () => 'A sorted string is easiest to count by its last letter. If it ends in vowel v, the letter before it is any vowel up to v, so appending v to any shorter sorted string ending at or before v works. This gives one count for each last vowel.',
  'running-sum': () => 'Extending a string by one letter means each new ending vowel adds up the counts of all earlier endings up to it. Going left to right through the vowels turns that into a running sum. One pass over five entries computes the whole next row.',
  'row-by-row': () => 'Lengths build one after another: row k holds the counts for strings of length k. Each new row is made from the previous row only, so older rows need not be kept. The final answer is the sum of the last row.',
  'enumerate-all': () => 'The direct method lists every string of length n and keeps the sorted ones. This is correct, but the number of strings grows fast with n, so it is far too slow at n = 50. It is only a check for small n.',
  'length-dp': () => 'Keep five counts, one per last vowel, and extend one length at a time. The work is proportional to n with five cells per row. This is the method the visual traces.',
  'stars-and-bars': () => 'A sorted string is decided by how many of each vowel it has, so the count is the number of ways to split n letters among five vowels. That equals C(n+4, 4), a closed form with a few multiplications. It is quick, but the table shows the reasoning step by step.',
  'chosen-approach': () => 'We choose the length-by-length table because it shows each step and needs only five counts. Listing every string is too slow, and the closed form hides the reasoning. The implementation builds the table one length at a time.',
}

const IMPLEMENTATION = {
  'build-start': step => `Set dp to five ones, one for each vowel as a single-letter string. Each entry counts the strings of the current length that end in that vowel. ${step.message}`,
  'build-extend': step => `Each vowel adds the entry to its left, which was already updated in this pass, so that entry holds the running sum up to its vowel. The positions are updated from left to right, so no second array is needed. ${step.message}`,
  'build-done': step => `Adding the five entries of the last row counts every sorted string of length ${step.length}. That sum is the answer the problem asks for. ${step.message}`,
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = FRAME_PHASE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: IMPLEMENTATION[scene.id](step), step }))
    // Only the build-extend scene can be empty, when n is 1 and no extension happens.
    return [{ title: scene.title, narration: 'Length one needs no extension: the first row is already the answer for n = 1. The walkthrough skips this step.', step: null }]
  }
  const text = TEXT[scene.id]
  if (!text) return [{ title: scene.title, narration: scene.title + '.' }]
  return [{ title: scene.title, narration: text(run) }]
}
