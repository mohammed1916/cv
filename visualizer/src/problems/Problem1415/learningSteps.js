// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Trace frames carry a `phase` (start, inspect, update, done); the implementation scenes filter on it.

// Authored teaching inputs. Each edge case has its own input, and its answer is stated in its narration.
export const examples = {
  rule: { n: 2, k: 4 },
  singleLength: { n: 1, k: 1 },
  singleLengthBeyond: { n: 1, k: 4 },
  firstString: { n: 3, k: 1 },
  lastString: { n: 3, k: 12 },
  beyondEnd: { n: 2, k: 7 },
  longest: { n: 10, k: 200 },
}

// Every valid string of length n in lexicographic order, built depth first. Small n only: used for teaching lists.
export function happyStrings(n) {
  const out = []
  const walk = prefix => {
    if (prefix.length === n) return out.push(prefix)
    for (const letter of 'abc') if (!prefix.endsWith(letter)) walk(prefix + letter)
  }
  walk('')
  return out
}

// Scenes whose beats come from the trace, keyed by the frame phase they show.
const FRAME_PHASES = {
  'start-check': ['start'],
  'options': ['inspect'],
  'choose-block': ['update'],
  'return-answer': ['done'],
}

const EMPTY = {
  'options': 'The rank is beyond the last string, so no letter is chosen.',
  'choose-block': 'The rank is beyond the last string, so no block is entered.',
}

// Narration for each text scene: two to four full sentences in original wording.
const TEXT = {
  'input-output': 'The input is two integers separated by a space: the length n and the rank k. The output is the k-th valid string of length n. When the rank is too large, the output is an empty string.',
  'expected-answer': 'The answer is a single string. Its letters are fixed one position at a time, so n and k together determine it completely.',
  'rule-order': 'Only the letters a, b and c are used. The valid strings are listed in alphabetical order, and each string appears exactly once.',
  'rule-no-repeat': 'A valid string never has two equal letters next to each other. After a letter, only the other two letters may follow. So the string aa never appears, while ab does.',
  'rule-rank': 'The rank counts from one, so rank 1 is the first string in the list. For length 2 the fourth string is bc, which is the answer for that input.',
  'edge-length-one': 'The length is one, the smallest allowed, so every valid string is a single letter. The answer for rank 1 is a, the trivial answer with no choice to make after the first letter. The single-letter list is a, b, c.',
  'edge-length-one-beyond': 'With length one only three strings exist, so rank 4 is past the end. The answer is an empty string, and the solver stops before it picks any letter.',
  'edge-first-string': 'Rank 1 is the first string of length 3, which is aba. It starts with a because a is the smallest letter, and it then takes the smallest letter that differs from its neighbour.',
  'edge-last-string': 'The last string of length 3 has rank 12, which equals the total count of 3 times 2 squared. The answer is cbc, the largest letter first and then the alternation b, c.',
  'edge-beyond-end': 'Length 2 has only six valid strings, so rank 7 is beyond the last one. The solver returns an empty string as soon as it compares the rank with the total.',
  'edge-longest': 'The longest allowed length is 10, and rank 200 is the largest allowed rank. The total is 3 times 2 to the ninth, which is 1536, so rank 200 exists and its answer is abcbabacbc.',
  'prefix-blocks': 'Strings that share a first letter sit next to each other in the sorted list. So the first letter a owns one contiguous block, then b owns the next block, and c owns the last one.',
  'block-size': 'After a prefix of length i, the remaining n minus i letters can be any valid tail. Each letter choice starts a block of 2 to the power n minus i minus 1 strings. Every block at that position has this same size.',
  'skip-earlier-blocks': 'Earlier blocks hold the smaller ranks, so the rank must lose their sizes before the next letter is chosen. The offset therefore becomes the rank minus 1, reduced by the blocks already passed, and it stays inside the chosen block.',
  'enumerate-all': 'Brute force lists every valid string in order and reads the k-th one. It is correct, but the number of strings grows as 3 times 2 to the power n minus 1, so the time is exponential in n.',
  'walk-until-rank': 'A depth-first walk counts complete strings and stops at the k-th one. It avoids storing the whole list, but it still visits up to k leaves, so its time grows with the rank instead of with the length.',
  'letter-by-letter': 'Choosing each letter from the block sizes skips every earlier block at once. The work is one step per position, so it takes O(n) time and O(n) space for the answer.',
  'chosen-strategy': 'Compute the block size for each position, pick the block that holds the rank, and shrink the offset. This takes O(n) steps, and it never lists a string that is not the answer.',
}

// One beat per trace frame for the implementation scenes; a narrated text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: EMPTY[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
