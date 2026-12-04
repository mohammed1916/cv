// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  single: { answerKey: 'T', k: 0 },
  uniform: { answerKey: 'FFFF', k: 0 },
  zeroBudget: { answerKey: 'TTFFTT', k: 0 },
  budgetCovers: { answerKey: 'TFTF', k: 4 },
  alternating: { answerKey: 'TFTFTF', k: 1 },
  mixed: { answerKey: 'TTTFFF', k: 1 },
}

const FRAME_PHASES = {
  'choose-letter': ['start'],
  'slide-window': ['window'],
  'return-best': ['done'],
}

const TEXT = {
  'input-output': 'The input is an answer key of T and F letters, plus a whole number k. The output is the longest run of one letter that can be made uniform using at most k flips. Each flip changes a single answer.',
  'expected-answer': 'For the current input, the longest achievable run is shown below. It is the best result over both letters, so every window for T and every window for F is considered.',
  'flip-rule': 'A run becomes uniform when every answer inside it matches one target letter. Answers that differ from that letter are the ones that must be flipped. Answers already matching the letter cost nothing.',
  'edge-empty-rejected': 'The key must contain at least one answer. The input check rejects an empty key before any step runs, so there is no run to measure.',
  'edge-single-answer': 'A single answer is already a uniform run of length one. It needs no flips, so the answer is one.',
  'edge-uniform-input': 'If every answer is already the same letter, the whole key is one run and no flips are needed. The answer is the full length of the key.',
  'edge-zero-budget': 'With k equal to zero, no flips are allowed, so the answer is the longest block of identical letters. The window must never contain the other letter.',
  'edge-budget-covers': 'When k is at least the key length, every answer can be flipped to one letter. The answer is then the whole key length.',
  'edge-alternating': 'Alternating answers break every run after one or two letters. A budget of one lets a window absorb one opposite letter, so the run grows to three.',
  'edge-mixed-blocks': 'Two blocks of different letters can each be extended. With one flip, the window can take in the boundary answer from the other block.',
  'edge-tie-letters': 'Both letters can produce the same best run length. The result is still just one number, and the loop over both letters keeps whichever run is longer.',
  'minority-flips': 'For a fixed target letter, the flips needed equal the count of the other letter inside the window. This makes the budget check a simple count instead of a search.',
  'grow-and-shrink': 'Extending the right end adds one answer, which may raise the flip count. When it exceeds k, moving the left end forward removes answers until the count fits again.',
  'one-letter-at-a-time': 'Running the same window scan for T and then for F covers both possible uniform outcomes. Each scan is independent, so the best of the two is the answer.',
  'every-window': 'Checking every window directly is correct because it considers every possible run. It is slow, since each window is counted from scratch.',
  'prefix-search': 'Prefix counts of each letter give the flips in any window in constant time. Searching for the furthest valid right end per left end is correct but adds a log factor.',
  'max-count-window': 'A single window can track the most common letter inside it and shrink only when the rest exceed k. This is a different route to the same answer, with a similar amount of bookkeeping.',
  'chosen-strategy': 'Run one sliding window for each letter, growing right and shrinking left when flips exceed k. Each answer enters and leaves the window at most once per letter, so the work is linear.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
