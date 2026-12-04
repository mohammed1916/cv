// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Fixed teaching examples for the edge-case scenes. They are authored here for this lesson.
export const edgeExamples = {
  single: 'z',
  pairedRuns: 'aabbcc',
  longRun: 'aaaaaaa',
  exactTriple: 'aaab',
  resetAfterBreak: 'aaabaaa',
  twoRuns: 'xxxyzzzz',
}

// Keep-or-delete decision for every character, using the same rule as the trace: a character is
// deleted only when the two kept characters before it are equal to it.
export function decisions(s) {
  const out = []
  const marks = []
  for (const ch of s) {
    const n = out.length
    const drop = n >= 2 && out[n - 1] === ch && out[n - 2] === ch
    if (!drop) out.push(ch)
    marks.push(drop ? 'deleted' : 'kept')
  }
  return { result: out.join(''), marks }
}

const FRAME_PHASES = {
  scan: ['scan'],
  done: ['done'],
}

const TEXT = {
  'input-output': 'The input is one string of 1 to 30 lowercase letters. The output is the string after deleting the fewest characters so that no three equal letters sit side by side.',
  'expected-answer': 'The answer keeps the original order of the letters. Only deletions are allowed; no letter is moved or changed.',
  'rule-keep-or-delete': 'Each letter is either kept or deleted. Deleting is needed only when keeping it would create three equal letters in a row.',
  'rule-triple': 'Three equal letters in a row are forbidden. Two equal letters in a row are allowed, so a run of two is never cut.',
  'edge-paired-runs': 'Here every run has length two or less, so nothing is deleted. The output equals the input.',
  'edge-long-run': 'A run of seven equal letters keeps its first two letters and loses the other five.',
  'edge-single-letter': 'A single letter has no neighbours to form a triple, so it is kept unchanged.',
  'edge-exact-triple': 'In a run of exactly three, the third letter is the only one deleted.',
  'edge-reset-after-break': 'A different letter resets the run. The run of a after the b starts again from zero, so its first two letters are kept.',
  'edge-two-runs': 'Two runs side by side are each cut independently: the first keeps two x letters, the second keeps two z letters.',
  'idea-last-two': 'Only the last two kept letters matter for the next decision. Everything earlier can no longer form a triple with a new letter.',
  'idea-drop-third': 'When a new letter matches the last two kept letters, it would be the third in a row, so it is dropped.',
  'idea-greedy': 'Deleting greedily from left to right is safe. Keeping an early letter never blocks a later letter that the rule would otherwise allow.',
  'alt-run-cap': 'Alternative: split the string into runs, then keep at most two letters from each run. This is correct and reads the same way as the rule.',
  'alt-rescan': 'Alternative: repeatedly delete a triple wherever one appears, then rescan. It is correct but may rescan the string many times.',
  'alt-dp': 'Alternative: dynamic programming over positions and the last two kept letters. It is correct but heavier than the problem needs.',
  'chosen-strategy': 'Choose the left-to-right stack: one pass, and the only memory is the kept answer. Each letter is read once.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    return steps.map(step => ({ title: scene.title, narration: `${step.message}`.trim(), step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

