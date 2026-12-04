// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (at most six). They are written for this explanation, not copied from any statement.
export const edgeExamples = {
  single: { s: 'q', power: 3, modulo: 10, k: 1, hashValue: 7 },
  wholeString: { s: 'abc', power: 1, modulo: 100, k: 3, hashValue: 6 },
  everyWindow: { s: 'abab', power: 3, modulo: 2, k: 2, hashValue: 1 },
  leftmost: { s: 'xyxy', power: 2, modulo: 1000, k: 2, hashValue: 74 },
  middle: { s: 'abcdef', power: 2, modulo: 1000, k: 2, hashValue: 11 },
  wrap: { s: 'zz', power: 26, modulo: 27, k: 2, hashValue: 0 },
}

// Each edge-case scene names the example it teaches and says what that case shows.
export const edgeScenes = {
  'edge-single-letter': { example: 'single', text: 'A one-letter string has exactly one window, and that window is the whole string.' },
  'edge-whole-string': { example: 'wholeString', text: 'When k equals the length of s, the only window is the whole string, so the scan performs no roll.' },
  'edge-power-one': { example: 'wholeString', text: 'With power 1 every letter keeps weight 1, so the hash is the plain sum of the letter values.' },
  'edge-every-window-matches': { example: 'everyWindow', text: 'With modulo 2 a hash can only be 0 or 1, so several windows can share the target hash.' },
  'edge-leftmost-match': { example: 'leftmost', text: 'When several windows match, the right-to-left scan overwrites the answer, so the leftmost match is kept.' },
  'edge-middle-match': { example: 'middle', text: 'A match can follow two nonmatching windows, so the scan must continue until it reaches index zero.' },
  'edge-letter-wrap': { example: 'wrap', text: 'The letter z has value 26, and reducing modulo 27 keeps each intermediate hash inside the modulus.' },
  'edge-zero-target': { example: 'wrap', text: 'A target of zero is an ordinary target: the hash of zz is 702, which is 0 modulo 27.' },
}

const TEXT = {
  'input-output': 'The input is a string s, a power, a modulus, a window length k and a target hash. The output is the first substring of length k whose hash equals the target.',
  'expected-answer': 'The answer is one substring of s with length k. When several windows match, the leftmost one is returned.',
  'hash-rule': 'The hash of a window is the sum of val(letter) times power raised to the letter’s offset, where the first letter has offset zero. The sum is taken modulo the modulus, and val(a) is 1 while val(z) is 26.',
  'scan-right-to-left': 'Scanning from the right makes the first letter of each window the one with exponent zero, so each new window only changes the letter at its left edge. The answer is the leftmost match, so the scan must visit every window anyway.',
  'power-weights': 'Each letter is weighted by a power of the base, so moving a letter changes the hash by a known amount. The letter that leaves the window always has the largest exponent, k minus one.',
  'rolling-update': 'The hash of the next window follows from the previous one by one multiply, one add and one subtract. That is constant work per window instead of hashing all k letters again.',
  'modular-reduction': 'Every step reduces modulo the given modulus, so numbers stay small. The subtraction adds the modulus back first so the result never goes negative.',
  'brute-force-windows': 'The direct method hashes every window from scratch and compares it to the target. It is simple and correct, but each window costs k letter multiplications, so the total is about n times k.',
  'store-all-hashes': 'Storing the hash of every window in an array gives the same answer with the same total time, and uses extra memory for all n hashes. The rolling scan needs only one running hash.',
  'roll-left-to-right': 'Scanning left to right moves the outgoing letter to the lowest exponent, which needs division by the base to undo. The right-to-left scan avoids that because the outgoing letter has a known fixed exponent.',
  'chosen-strategy': 'Scan from right to left with a single running hash, and overwrite the answer on each match. Each window is handled in constant work, so the whole scan is linear in the length of s.',
  'phase-start': 'The scan starts by hashing the last window of length k directly. This hash is the starting value for every later roll.',
  'phase-roll': 'Each roll removes the letter leaving on the right, with weight power to the power k minus one, and adds the letter entering on the left with weight one. Then the hash is reduced modulo the modulus.',
  'phase-match': 'When a window hash equals the target, that window becomes the current answer. The scan continues, so a match further left would replace it.',
  'phase-done': 'The scan has reached index zero, so the recorded answer is the leftmost match. The result is the substring of length k that starts there.',
}

const FRAME_PHASES = {
  'phase-start': ['start'],
  'phase-roll': ['roll'],
  'phase-match': ['match'],
  'phase-done': ['done'],
}

const frameKind = frame => frame.kind ?? frame.phase

function answerFor(example) {
  const trace = buildTrace(example)
  return { result: trace.result, index: trace.frames[trace.frames.length - 1].answer }
}

// One beat per frame for the implementation scenes; a text beat when no frame of the run matches.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    const steps = run ? run.frames.filter(frame => phases.includes(frameKind(frame))) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${TEXT[scene.id]} ${step.message}`, step }))
    const fallback = scene.id === 'phase-match' ? 'No window in this run matches the target, so no match is recorded and this step does not run.' : ''
    return [{ title: scene.title, narration: `${TEXT[scene.id]} ${fallback}`.trim() }]
  }
  if (edgeScenes[scene.id]) {
    const { example, text } = edgeScenes[scene.id]
    const { result, index } = answerFor(edgeExamples[example])
    return [{ title: scene.title, narration: `${text} For this example, the first match is "${result}" at index ${index}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
