// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching inputs for the edge-case scenes. They are authored for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: ['harbor'],
  noSharedStart: ['north', 'south', 'north'],
  emptyMember: ['lantern', '', 'lamp'],
  prefixIsWord: ['cloud', 'cloudy', 'clouds'],
  identical: ['ridge', 'ridge'],
  divergeLate: ['stream', 'streaks', 'strip'],
}

// The implementation scenes draw one beat per trace frame of the matching phase.
const TRACE_PHASE = {
  'start-candidate': 'init',
  'pick-column': 'check_col',
  'check-string': 'check_row',
  'compare-char': 'compare_char',
  'stop-short': 'out_of_bounds',
  'stop-mismatch': 'mismatch',
  'grow-prefix': 'col_complete',
  'return-prefix': 'done',
}

// Text beats: two sentences each, with the authored example named in the second where one applies.
const NARRATION = {
  'input-output': [
    'The input is a JSON object with a strs array of lowercase words, from one word up to 200 words. The output is the longest prefix that every word starts with.',
    'For the words in this run, the answer is the text that every word begins with, read from the first letter.',
  ],
  'expected-answer': [
    'The answer is a single string, possibly empty. It can never be longer than the shortest word in the list.',
    'The run below shows that answer once the scan finishes.',
  ],
  'prefix-rule': [
    'A prefix must start at the first letter of every word. Any letter after a gap or a difference cannot belong to the answer.',
    'So the answer is built from the front of the list, one letter at a time, and never from the middle of a word.',
  ],
  'edge-single-word': [
    'With one word, every word in the list trivially agrees with itself, so the whole word is the prefix.',
    'In this example the only word is "harbor", and the answer is that same word.',
  ],
  'edge-no-shared-start': [
    'When the first letters differ, no prefix exists and the answer is the empty string.',
    'In this example the words start with n, s and n, so the first column already fails and the answer is empty.',
  ],
  'edge-empty-member': [
    'An empty string has no letters, so it can share no column with the first word. Its presence forces the answer to be empty.',
    'In this example the middle word is empty, so the scan stops before column zero and returns the empty string.',
  ],
  'edge-prefix-is-word': [
    'A whole word can be the shared prefix. Then every other word must extend it, and the answer is that full word.',
    'In this example "cloud" is a prefix of "cloudy" and "clouds", so the answer is "cloud".',
  ],
  'edge-identical-words': [
    'When every word is the same, every column agrees, so the scan reaches the end of the first word.',
    'In this example both words are "ridge", so the answer is the whole word "ridge".',
  ],
  'edge-diverge-late': [
    'Words can agree for several letters and then split. The answer keeps everything before the first split and nothing after it.',
    'In this example the words agree on "str" and then differ at the fourth letter, so the answer is "str".',
  ],
  'edge-shortest-limit': [
    'The prefix can never be longer than the shortest word, because a shorter word has no letter at the next column to match.',
    'That is why the scan checks the length of each other word before it reads a letter from it.',
  ],
  'edge-malformed-input': [
    'Each word must hold only lowercase English letters, at most 200 of them, and the list must hold between one and 200 words.',
    'Anything else, such as an uppercase letter or a missing strs array, is rejected before any step runs.',
  ],
  'column-view': [
    'Instead of comparing whole words, read the words down one column at a time. Column zero is the first letter of each word, column one is the second, and so on.',
    'A column is shared when every word has the same letter there, so the prefix grows one column at a time.',
  ],
  'stop-at-first-failure': [
    'Once one column fails, every later column is also excluded, because the prefix must be unbroken from the start.',
    'So the scan can stop at the first failing column and return what it has confirmed so far.',
  ],
  'prefix-shrinks': [
    'The candidate starts as the whole first word and can only shrink, never grow past a column that failed earlier.',
    'Each new column either extends the prefix by one letter or ends it.',
  ],
  'pairwise-reduce': [
    'Another option finds the common prefix of the first two words, then compares that result with the third word, and so on. Each step only shortens the running answer.',
    'It is correct and simple, but it reads the same letters again whenever the running prefix stays long.',
  ],
  'sorted-endpoints': [
    'Sorting the words puts the most different two at the ends of the list. The common prefix of the first and last sorted words is also shared by every word in between.',
    'It is correct, but the sort costs more than one scan of the columns.',
  ],
  'trie-walk': [
    'Build a trie of all words and walk down from the root while each node has exactly one child and is not the end of a word. The walk spells the prefix.',
    'It is correct, but it spends extra memory on the trie, which the column scan does not need.',
  ],
  'chosen-strategy': [
    'Use the column scan: walk down the first word one column at a time, and stop at the first column where some word is too short or differs. Each character is compared at most once.',
    'The time is proportional to the total number of characters, and the extra space is constant.',
  ],
}

const MISSING = [
  'This run has no step for this phase, because the scan never reaches it for this input.',
  'The trace moves on to the next phase without a visible change.',
]

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: MISSING.join(' ') }]
  }
  const sentences = NARRATION[scene.id]
  return [{ title: scene.title, narration: sentences ? sentences.join(' ') : scene.title }]
}
