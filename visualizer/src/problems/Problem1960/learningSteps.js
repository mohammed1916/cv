// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  nested: 'xyzyxq',
  even: 'abba',
  pair: 'ab',
  repeated: 'aaaa',
  endpoint: 'aabaa',
  touching: 'abacdc',
}

// Answers for the examples above, as the narration states them. The node test checks them against an exhaustive search.
export const edgeAnswers = { nested: 5, even: 1, pair: 1, repeated: 3, endpoint: 3, touching: 9 }

// Trace phases map one-to-one onto the implementation scenes.
const TRACE_PHASES = ['expand', 'combine', 'done']

const EDGE = {
  'edge-nested': { key: 'nested', text: 'A palindrome nested inside a longer one overlaps it, so both cannot be chosen.' },
  'edge-even': { key: 'even', text: 'The even palindrome bb is not odd length, so it never counts toward the product.' },
  'edge-pair': { key: 'pair', text: 'Two different letters give two single-letter palindromes, and their product is the answer.' },
  'edge-overlap': { key: 'repeated', text: 'Overlapping palindromes such as aaa at two positions cannot both be used, so the split keeps them apart.' },
  'edge-endpoint': { key: 'endpoint', text: 'At each endpoint only the longest palindrome matters, so aba beats the single letter at its end.' },
  'edge-touching': { key: 'touching', text: 'Two palindromes that touch at the split are allowed, because they do not share a position.' },
  'edge-mismatch': { key: 'even', text: 'Growing from a centre stops at the first mismatch, so the walk never reaches past it.' },
  'edge-minimum': { key: 'pair', text: 'The smallest input has two letters, and the answer is still at least 1.' },
}

const TEXT = {
  'input-output': 'The input is a lowercase string of 2 to 14 letters. The output is the largest product of the lengths of two palindromes that do not overlap. Every example on this page is a short string that you can trace by hand.',
  'expected-answer': 'The answer is the best product over every split of the string. The product always uses an odd-length palindrome on each side. Check the value against the trace before moving on.',
  'odd-palindrome-rule': 'A palindrome reads the same forwards and backwards. This problem counts only odd-length palindromes, which have a single centre letter. A single letter is already an odd palindrome, so every position has at least one.',
  'overlap-rule': 'The two palindromes must not share a position. Choosing one on the left of a split and one on the right keeps them apart. Splitting the string at one index is how the method enforces that rule.',
  'centre-expansion': 'Every odd palindrome has a centre letter. Growing outward from each centre finds all of them, one matching pair of letters at a time. Each centre records every length it reaches before the match fails.',
  'endpoint-best': 'For each index, keep the longest palindrome that ends there and the longest that starts there. Those two arrays are all the combining step needs. Taking a maximum over these arrays keeps the longest choice at every position.',
  'split-combine': 'Sweep a split between two positions. The best palindrome ending at or before the split pairs with the best one starting after it. The largest product over all splits is the answer.',
  'pairs-brute': 'Trying every pair of palindromes is correct but slow, because the number of palindromes can grow quickly with the length of the string. It is useful as a check on the faster methods.',
  'centre-expand-all': 'Expanding from every centre costs at most about n squared steps. That is fast enough for the short strings shown here. It is the method the visualizer runs.',
  'manacher': 'Manacher finds all palindrome radii in linear time. It is faster, but the expansion method is easier to follow step by step. Its prefix and suffix combine step is the same as the one shown here.',
  'chosen-strategy': 'Expand every centre to record the best palindromes at each endpoint, then combine the prefix and suffix best values at each split. The scenes that follow show each frame of that strategy.',
}

// A frame becomes three short sentences: where the walk is, what happened, and why it matters.
function narrateFrame(step) {
  if (step.phase === 'expand') {
    return [
      `Centre ${step.centre} grows outward while the outer letters match.`,
      step.message,
      `Pointers l=${step.l} and r=${step.r} mark the palindrome that is recorded at its end r and its start l.`,
    ].join(' ')
  }
  if (step.phase === 'combine') {
    return [
      `Split after index ${step.split}: the left side ends there and the right side starts at ${step.split + 1}.`,
      step.message,
      'Only the largest product found so far is kept.',
    ].join(' ')
  }
  return [`All centres have been expanded and every split has been compared.`, step.message].join(' ')
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (TRACE_PHASES.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  if (EDGE[scene.id]) {
    const { key, text } = EDGE[scene.id]
    return [{ title: scene.title, narration: `${text} Example ${edgeExamples[key]} has answer ${edgeAnswers[key]}.` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For ${run.input.s}, the answer is ${run.result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
