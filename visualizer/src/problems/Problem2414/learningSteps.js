// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.

// Six teaching inputs written for this visualizer. None is copied from a problem statement.
export const edgeExamples = {
  single: 'q',
  repeated: 'bbcd',
  gap: 'bdfh',
  wrap: 'yzab',
  full: 'abcdefghijklmnopqrstuvwx',
  mixed: 'dcbaxyz',
}

// Longest run of consecutive letters, scanned left to right. Expects a non-empty string.
export function longestRun(s) {
  let best = 1
  let bestStart = 0
  let start = 0
  let run = 1
  for (let i = 1; i < s.length; i++) {
    if (s.charCodeAt(i) === s.charCodeAt(i - 1) + 1) {
      run++
    } else {
      start = i
      run = 1
    }
    if (run > best) {
      best = run
      bestStart = start
    }
  }
  return { length: best, text: s.slice(bestStart, bestStart + best) }
}

// Each edge-case scene names its teaching example and explains the case in its own words.
export const edgeScenes = {
  'edge-single-letter': {
    example: 'single',
    narration: 'A single letter is a run of length 1. There is no neighbour to extend it. The answer for this input is 1.',
  },
  'edge-repeated-letters': {
    example: 'repeated',
    narration: 'A letter is never one greater than itself, so each repeat starts a new run. The b, c, d part is the only run that grows. Repeats therefore reset the count.',
  },
  'edge-gap': {
    example: 'gap',
    narration: 'The step from b to d skips c, so it is not a continuous run. Every letter here starts its own run of length 1. The answer is 1.',
  },
  'edge-alphabet-wrap': {
    example: 'wrap',
    narration: 'In yzab, z is followed by a, which is not one greater than z. The run breaks there, and the wrap never extends a run. Both yz and ab have length 2.',
  },
  'edge-full-alphabet': {
    example: 'full',
    narration: 'Every neighbouring pair advances by exactly one, so the whole string is one run. The answer equals the length of the string. Here that is 24.',
  },
  'edge-descending': {
    example: 'mixed',
    narration: 'Letters that step backward never extend a run. In dcba, each letter restarts the run at length 1. The answer must come from a later run that grows.',
  },
  'edge-tail-run': {
    example: 'mixed',
    narration: 'The longest run can sit at the end of the string. In dcbaxyz, the xyz part grows to length 3 after the earlier restarts. The scan keeps the best value seen so far, so it is not lost.',
  },
  'edge-tie': {
    example: 'wrap',
    narration: 'Two runs can have the same length. In yzab, yz and ab both reach 2, and either one gives the same answer. The scan keeps the first best run it finds.',
  },
}

const TEXT = {
  'input-output': 'The input is a JSON object with s, a string of 1 to 24 lowercase letters. The output is the length of the longest run of consecutive letters in s. The example below shows that run.',
  'expected-answer': 'For the current input, the answer is the length of the longest run. The scan below reaches the same number.',
  'rule-run': 'A run is a substring in which each letter is exactly one greater than the letter before it. The answer is the length of the longest run. A single letter always counts as a run of length 1.',
  'neighbour-check': 'Each letter is compared only with the letter just before it. That one comparison decides whether the current run continues. Nothing further back in the string needs checking.',
  'run-start': 'The scan keeps the position where the current run began. When the comparison succeeds, the run grows. The best length seen so far is recorded alongside it.',
  'break-restarts': 'When a letter does not follow its predecessor, the current run restarts at that letter. The previous run is finished and its length is already recorded. Only the new run can grow from here.',
  'all-substrings': 'Checking every substring for the alphabet property would be correct. But a string of length n has about n squared substrings, and each check scans its letters. This grows too quickly for long strings.',
  'sliding-window': 'A window can grow while neighbouring letters keep advancing and move its start at each break. That is correct and linear. It is the same idea as the run scan, written with two indices.',
  'run-scan': 'One left-to-right pass is enough. The current run length depends only on the previous letter, so no other letters need storing. The total work is linear in the string length.',
  'chosen-strategy': 'Scan once, track the current run length, and keep the best length seen so far. Each letter is compared once with its predecessor. The extra space is constant.',
}

// Implementation scenes take their beats from the trace frames of the matching phase.
const IMPLEMENTATION = {
  'extend-run': {
    phase: 'extend',
    lead: 'The current letter is exactly one after the previous letter, so the run grows by one.',
    empty: 'No letter in this input follows its predecessor, so no run grows. This step does not run for this input.',
  },
  'restart-run': {
    phase: 'restart',
    lead: 'The current letter does not follow the previous one, so a new run starts at this position.',
    empty: 'Every letter continues the previous run, so no restart happens for this input. This step does not run.',
  },
  'return-best': {
    phase: 'done',
    lead: 'The scan has finished, so the best run found is the answer.',
    empty: 'The scan always ends with a result, so this step runs once. The answer is the best run length.',
  },
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === impl.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${impl.lead} ${step.message}`, step }))
    return [{ title: scene.title, narration: impl.empty }]
  }
  const edge = edgeScenes[scene.id]
  if (edge) return [{ title: scene.title, narration: edge.narration }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
