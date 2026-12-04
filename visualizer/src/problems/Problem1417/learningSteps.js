// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Trace frames in algorithm.js carry a `phase`, so implementation scenes filter by phase.

// Fixed teaching examples for the edge-case scenes. Authored here, not copied from any problem statement.
export const edgeExamples = {
  singleLetter: 'a',
  singleDigit: '7',
  surplusDigit: '1a2',
  tie: 'a1',
  impossible: 'aaa1',
  onlyOneKind: 'abc',
  empty: '',
}

const FRAME_PHASES = {
  'split-groups': ['split'],
  'check-counts': ['check'],
  'start-longer': ['start'],
  'interleave': ['interleave'],
  'result': ['result'],
}

// Every text scene has two to four full sentences of original narration.
const TEXT = {
  'input-output': 'The input is a string of 1 to 500 characters, each a lowercase letter or a digit. The output is a rearranged string made from the same characters, or an empty string when no arrangement works. Every step in the walkthrough is drawn from this one input.',
  'expected-answer': 'Any arrangement whose neighbours differ in kind is a correct answer. The visualizer returns one fixed arrangement, so the same input always gives the same output. The answer shown in this scene comes from the current input.',
  'rule-alternate': 'Neighbouring characters must differ in kind, so a letter may sit next to a digit but never next to another letter. Read left to right, the kinds must follow the pattern letter, digit, letter, digit, or the reverse. Any output that breaks this pattern is rejected.',
  'rule-count-gap': 'Letters and digits must alternate, so their counts can differ by at most one. If one kind has two more items than the other, two of them must end up adjacent. That is why the solver checks the counts before it builds anything.',
  'edge-single-letter': 'A single letter has no neighbour, so nothing can clash with it. Its counts are one letter and zero digits, a difference of one, which the rule allows. The answer is that letter, unchanged.',
  'edge-single-digit': 'A single digit is valid for the same reason: there is no neighbour to clash with. Its counts are zero letters and one digit, a difference of one. The answer is that digit, unchanged.',
  'edge-surplus-digit': 'Digits outnumber letters by exactly one, the largest gap the rule allows. The digits must occupy both ends, so the arrangement starts with a digit. The solver starts with the longer group, which is the digit group here.',
  'edge-tie': 'With equal counts, either kind could start the string. This solver starts with the letter group, so the answer begins with a letter. The two kinds still alternate all the way to the end.',
  'edge-impossible': 'Here letters outnumber digits by two. Only one digit is available to separate three letters, so two letters must touch somewhere. The answer is an empty string.',
  'edge-only-one-kind': 'With no digits at all, every neighbour pair is two letters, so nothing can alternate. The count difference equals the whole length, which is far beyond one. The answer is an empty string.',
  'edge-empty': 'The problem needs at least one character, so an empty string is outside the input. The input check rejects it before any step runs. For this case the walkthrough has no trace to show.',
  'two-groups': 'Splitting the characters into a letter group and a digit group makes the rule easy to satisfy. Each group keeps its own order, so taking one item from each group in turn gives alternation. The remaining question is which group goes first.',
  'count-check': 'Only the sizes of the two groups decide whether an arrangement exists, not which characters they hold. The difference must be at most one, because each item from the larger group needs a separator. Two counts are enough to answer the feasibility question.',
  'longer-first': 'Before any placement, the solver chooses the longer group to go first. Starting with the longer group places its extra item at the front, so the shorter group can fill every gap between items. Starting with the shorter group would leave two items of the longer kind adjacent at the end.',
  'brute-force': 'Try every ordering of the characters and keep the first one whose neighbours differ in kind. This is correct because it examines every possible answer. Its cost grows with the factorial of the length, so it only suits very short strings.',
  'backtracking': 'Build the string one character at a time, adding only a character whose kind differs from the last one. When a branch reaches a dead end, undo the last choice and try another. It is correct and prunes many orders, but in the worst case it still explores a large number of prefixes.',
  'split-interleave': 'Count the two groups, check their sizes, then interleave them in one pass. Each character is read a fixed number of times, so the time grows linearly with the length. The extra space holds the two groups and the output, which is also linear.',
  'chosen-strategy': 'The chosen approach is to split, check the counts, then interleave from the longer group. It runs in linear time and needs linear extra space. It matches the feasibility rule exactly, so no ordering is ever tested.',
}

const TITLES_FOR_EDGE = {
  'edge-single-letter': 'Single letter',
  'edge-single-digit': 'Single digit',
  'edge-surplus-digit': 'Digits outnumber letters by one',
  'edge-tie': 'Equal counts',
  'edge-impossible': 'Letters outnumber digits by two',
  'edge-only-one-kind': 'No digits at all',
  'edge-empty': 'Empty input',
}

// One beat per frame for the implementation scenes; a single narrated beat for text scenes.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: 'This step does not run for this input. The counts already decide the answer before it is reached.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? TITLES_FOR_EDGE[scene.id] ?? scene.title }]
}
