// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching strings for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  single: '7',
  zeros: '00',
  repeated: '1111',
  distinct: '123',
  duplicate: '1212',
  unequal: '112',
}

// Implementation scenes draw from trace frames whose phase matches.
const FRAME_PHASES = {
  'build-prefix': ['start'],
  'scan-windows': ['scan'],
  'return-result': ['done'],
}

const PHASE_LEAD = {
  start: 'The prefix table stores running digit counts, so any window can be read by subtracting two rows.',
  scan: 'Each window [l, r] is checked by comparing its ten digit counts.',
  done: 'The answer is the number of entries in the set of distinct qualifying substrings.',
}

const TEXT = {
  'input-output': run => `The input is a string of decimal digits${run ? `, here "${run.input.s}"` : ''}. The output is one integer: how many distinct substrings have equal digit frequencies.`,
  'expected-answer': run => run
    ? `For "${run.input.s}" the expected answer is ${run.result}. Every number in the answer is a count of distinct text, not of positions.`
    : 'The expected answer is one count of distinct qualifying substrings.',
  'qualify-rule': () => 'A substring qualifies when every digit that appears in it occurs the same number of times. Digits that do not appear are ignored, so only nonzero counts are compared. A qualifying substring is counted once, even if its text appears at several positions.',
  'edge-single-digit': () => 'A string of one digit has one substring, and that substring has a single digit with frequency one. The answer is therefore 1. This is the smallest valid input.',
  'edge-zero-digit': () => `Zero is an ordinary digit with no special rule. In "${edgeExamples.zeros}" the substrings are "0" and "00", and each has one digit value repeated, so the answer is 2.`,
  'edge-repeated-digit': () => `In "${edgeExamples.repeated}" every substring contains only the digit 1, so every substring qualifies. The four substrings have different lengths, so they are four distinct texts and the answer is 4.`,
  'edge-all-distinct': () => `In "${edgeExamples.distinct}" each digit appears once inside any window, so every window qualifies. The six windows are 1, 2, 3, 12, 23 and 123, all distinct, so the answer is 6.`,
  'edge-duplicate-text': () => `In "${edgeExamples.duplicate}" the text "1" appears at two positions and "12" appears at two positions. Each qualifying text is counted once, so the set of distinct text gives 5, not the number of positions.`,
  'edge-unequal-counts': () => `In "${edgeExamples.unequal}" the window "112" has two 1s and one 2, so its counts differ and it is rejected. The remaining distinct windows are 1, 11, 12 and 2, so the answer is 4.`,
  'edge-max-length': () => 'The visualizer caps the input at 12 digits. A string of length n has n times (n + 1) divided by 2 windows, so the trace stays small enough to step through at this limit.',
  'edge-empty-input': () => 'An empty string has no digits and no substrings to count. The input check rejects it before any step runs.',
  'prefix-difference': () => 'The count of digit d inside window [l, r] equals presum[r + 1][d] minus presum[l][d]. Subtracting two prefix rows gives every window\'s counts without rescanning its digits.',
  'window-check': () => 'A window is accepted when its nonzero counts are all equal. Counts of zero are skipped, so a digit that is absent from the window does not block it.',
  'dedupe-set': () => 'Two windows with the same text are one substring, even when they start at different positions. A set keeps one copy of each qualifying text, so repeated text is not counted twice.',
  'direct-count': () => 'The simplest method builds each substring and counts its digits from scratch. It is correct for short strings, but each window rescans its own digits. The cost grows with the window length as well as the number of windows.',
  'prefix-windows': () => 'A prefix table reads each window\'s ten digit counts by subtraction. The window check becomes a fixed-size comparison, which is the basis of the chosen method.',
  'suffix-trie': () => 'A suffix trie also finds distinct substrings, but it stores many more nodes and is harder to follow for counting qualifying text. The set of strings used by the chosen method is simpler for this problem size.',
  'chosen-strategy': () => 'Build a prefix table of digit counts, then test each window with ten subtractions and a set of qualifying texts. This keeps the window check constant-size and handles duplicate text with one set.',
  'build-prefix': () => 'The first phase fills a table with one row per prefix length. Each row copies the previous row and adds one to the digit just read.',
  'scan-windows': () => 'The second phase tests every window [l, r] in order. A window that qualifies is added to the set, and a repeat leaves the set unchanged.',
  'return-result': () => 'The last phase returns the number of distinct qualifying substrings. That number is the size of the set after every window has been tested.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({
      title: scene.title,
      narration: `${PHASE_LEAD[step.phase] ?? ''} ${step.message}`.trim(),
      step,
    }))
    return [{ title: scene.title, narration: `${TEXT[scene.id](run)} This input has no frame for this phase.` }]
  }
  const write = TEXT[scene.id]
  return [{ title: scene.title, narration: write ? write(run) : scene.title }]
}
