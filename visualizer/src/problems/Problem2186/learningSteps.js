// Scene-to-frame mapping for the guided story. Pure JS with no JSX and no imports, so the node test can load it directly.

// Authored teaching inputs for the edge-case scenes. They are our own examples, not taken from any problem statement.
export const edgeExamples = {
  anagram: { s: 'abc', t: 'cab' },
  disjoint: { s: 'xy', t: 'zw' },
  single: { s: 'a', t: 'b' },
  subset: { s: 'aab', t: 'b' },
  repeat: { s: 'aaaa', t: 'a' },
  longest: { s: 'a'.repeat(16), t: 'b'.repeat(16) },
}

// Per-letter counts and gaps for the requirement scenes. Only letters present in at least one string are listed.
export function letterGaps({ s, t }) {
  const cs = Array(26).fill(0)
  const ct = Array(26).fill(0)
  for (const ch of s) cs[ch.charCodeAt(0) - 97] += 1
  for (const ch of t) ct[ch.charCodeAt(0) - 97] += 1
  return Array.from({ length: 26 }, (_, c) => ({
    letter: String.fromCharCode(97 + c), inS: cs[c], inT: ct[c], gap: Math.abs(cs[c] - ct[c]),
  })).filter(row => row.inS > 0 || row.inT > 0)
}

// Each implementation scene shows the trace frames of one phase.
const PHASE_BY_SCENE = {
  'build-counts': 'count',
  'compare-letters': 'letter',
  'return-steps': 'done',
}

const LEAD = {
  'build-counts': 'Each letter of s and t is tallied into its own counter, so later steps compare exact counts.',
  'compare-letters': 'For each letter, the gap between its two counts is added to the running total.',
  'return-steps': 'After every letter has been compared, the running total is the answer.',
}

const FALLBACK = {
  'build-counts': 'The letters of both strings are counted before any comparison.',
  'compare-letters': 'Each letter with a nonzero count contributes its gap to the total.',
  'return-steps': 'The total of all gaps is returned.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with two lowercase strings, s and t. This visualizer accepts from 1 to 16 letters in each string. The output is one whole number: the fewest letters to add so that both strings become anagrams.',
  'expected-answer': 'The answer is a count of added letters, not a new string. For the current input it is shown in the visual, and it is zero when the strings already match.',
  'rule-gap': 'Each step adds one letter to either string. For each letter, the two counts must end equal, so that letter needs exactly the difference between its counts. The answer is the sum of those differences over all letters.',
  'edge-anagram': 'When the strings are already anagrams, every letter has the same count on both sides. Every gap is zero, so no steps are needed and the answer is 0.',
  'edge-disjoint': 'When the strings share no letters, each letter of s is missing from t and each letter of t is missing from s. Every letter must be appended, so the answer is the total length of both strings. In the example the answer is 4.',
  'edge-single-letter': 'Two one-letter strings with different letters give two gaps of one: the letter in s is missing from t, and the letter in t is missing from s. The answer is 2. Two equal single letters would need 0.',
  'edge-subset': 'When one string contains all letters of the other with some to spare, the surplus letters are the gap. In aab and b, the letter a is short by two and b matches exactly, so the answer is 2.',
  'edge-repeat-deficit': 'A repeated letter can create a large gap even when the other string is short. In aaaa and a, the letter a has counts 4 and 1, so its gap is 3. The answer is 3.',
  'edge-length-limit': 'This visualizer caps each string at 16 letters, so the largest example uses 16 letters per side. Here s is all a and t is all b, so both letters have a gap of 16. The answer is 32.',
  'edge-empty': 'The problem needs at least one letter in each string, and the visualizer rejects an empty string before any step runs. Without letters there is no count to compare, so no answer is produced.',
  'edge-unused-letters': 'A letter that appears in neither string has a count of zero on both sides, so its gap is zero and it adds nothing. Only letters present in at least one string add to the total. In xy and zw, the other 22 letters contribute nothing.',
  'intuition-counts': 'Order does not matter for an anagram, only how many times each letter occurs. Counting the letters of each string captures everything the comparison needs. The counts are the whole story.',
  'intuition-gap': 'If s has more copies of a letter than t, t must gain exactly that many copies. Each added copy closes one unit of the gap, so the gap is the number of steps for that letter.',
  'intuition-independent': 'Adding one letter never changes the count of a different letter. That means the per-letter gaps do not interact, and the total is simply their sum.',
  'intuition-either-side': 'A step can add to either string, so a surplus can be closed from the side that is short. Which side receives the letter does not matter, because each step lowers the total gap by exactly one.',
  'alt-search': 'One approach tries sequences of appended letters until both strings match, keeping the shortest. It is correct, but the number of sequences grows very quickly with the length of the strings.',
  'alt-sorted-merge': 'Sorting both strings places equal letters next to each other, and a merge can then read off the differences. It is correct, but sorting costs more than counting when the alphabet is only 26 letters.',
  'alt-count-array': 'Keep 26 counters for each string and add up the absolute differences. Each string is read once and the comparison touches 26 counters, so the work grows only with the input length.',
  'chosen-strategy': 'Use one counter per letter for each string, then sum the absolute differences. This reads each string once and compares 26 letters, the fewest operations among the approaches shown.',
}

// Requirement and intuition scenes yield one text beat. Implementation scenes yield one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_BY_SCENE[scene.id]
  if (phase) {
    const frames = (run?.frames ?? []).filter(frame => (frame.kind ?? frame.phase) === phase)
    if (frames.length) {
      return frames.map(step => ({ title: scene.title, narration: `${LEAD[scene.id]} ${step.message}`, step }))
    }
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
