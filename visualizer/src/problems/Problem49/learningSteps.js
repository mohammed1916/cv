// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching word lists for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  emptyWord: ['', 'ox', ''],
  singleWord: ['lamp'],
  noAnagrams: ['cup', 'pen', 'ink'],
  allAnagrams: ['least', 'slate', 'steal', 'tales'],
  repeatedLetters: ['aab', 'abb', 'bab', 'aba'],
  duplicateWords: ['rose', 'rose', 'sore'],
}

// Expected groups for the lists above, in creation order. Checked by the node tests against a letter-count oracle.
export const edgeAnswers = {
  emptyWord: [['', ''], ['ox']],
  singleWord: [['lamp']],
  noAnagrams: [['cup'], ['pen'], ['ink']],
  allAnagrams: [['least', 'slate', 'steal', 'tales']],
  repeatedLetters: [['aab', 'aba'], ['abb', 'bab']],
  duplicateWords: [['rose', 'rose', 'sore']],
}

// The list the rule scene draws: two pairs of anagrams and one word on its own.
export const RULE_EXAMPLE = ['night', 'lemon', 'thing', 'melon', 'grape']

// Which authored list each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-empty-word': 'emptyWord',
  'edge-single-word': 'singleWord',
  'edge-no-anagrams': 'noAnagrams',
  'edge-all-anagrams': 'allAnagrams',
  'edge-repeated-letters': 'repeatedLetters',
  'edge-duplicate-words': 'duplicateWords',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'impl-start': ['init'],
  'impl-pick': ['pick'],
  'impl-key': ['sort'],
  'impl-existing': ['existing'],
  'impl-new-group': ['new_group'],
  'impl-append': ['append'],
  'impl-done': ['done'],
}

const TEXT = {
  'input-output': 'The input is a list of words made of lowercase letters. The output is the same words split into groups, where every group holds words that are anagrams of each other. Every input word appears in exactly one group.',
  'expected-answer': 'For the current input, the expected groups are shown below. This visualizer lists the groups in the order they were first created, and the words in each group in input order.',
  'req-anagram': 'Two words are anagrams when they use the same letters the same number of times. The order of the letters does not matter. In this example night and thing share a group, lemon and melon share another, and grape stands alone.',
  'edge-empty-word': 'An empty word has no letters, so its key is the empty string. All empty words are anagrams of each other and share one group.',
  'edge-single-word': 'A list with one word gives one group that holds just that word.',
  'edge-no-anagrams': 'When no two words share their letters, every word gets its own group. The number of groups equals the number of words.',
  'edge-all-anagrams': 'When every word uses the same letters, all of them land in one group. The first word creates it, and the rest join it.',
  'edge-repeated-letters': 'Letter counts matter, not just which letters appear. Two a and one b is a different key from one a and two b, so those words go to different groups.',
  'edge-duplicate-words': 'The same word can appear more than once. Each copy is still placed, so the group holds it twice.',
  'intuition-sorted-key': 'Sorting the letters of a word gives a key that ignores their order. Every anagram of the word sorts to the same key.',
  'intuition-same-key': 'Words with the same key belong together, and words with different keys do not. A map from key to group collects them in one pass.',
  'intuition-group-order': 'A group is created the first time its key appears. Keeping groups in creation order makes the output easy to follow.',
  'alt-pair-compare': 'One approach compares every pair of words to see whether they are anagrams. It is correct, but the number of pairs grows with the square of the list length.',
  'alt-letter-count': 'Another approach builds a key from the count of each of the 26 letters. It avoids sorting, so each word costs time linear in its length. The key is a longer string to store.',
  'alt-sorted-key-map': 'The third approach sorts each word to make its key and uses a map from key to group. Each word is handled once.',
  'chosen-strategy': 'Sort the letters of each word to form its key, and append the word to the group under that key. The time is the total cost of sorting the words. The map holds one entry per distinct key.',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The map starts empty, so no word has a group yet.',
  'impl-pick': 'The next word is taken from the list.',
  'impl-key': 'Sorting the word\'s letters gives its key.',
  'impl-existing': 'The key already has a group, so the word will join it.',
  'impl-new-group': 'The key is new, so an empty group is created for it.',
  'impl-append': 'The word is added to the group under its key.',
  'impl-done': 'Every word is placed, so the groups are returned.',
}

const MISSING_TEXT = {
  'impl-pick': 'The current list is empty, so there is no word to take.',
  'impl-key': 'The current list is empty, so no key is built.',
  'impl-existing': 'No two words in the current list share a key, so no word joins an existing group.',
  'impl-new-group': 'The current list is empty, so no group is created.',
  'impl-append': 'The current list is empty, so no word is appended.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message ?? frame.why ?? ''}`.trim(), frame }))
    return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? 'This step does not run for the current input. The next scene continues the same trace.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
