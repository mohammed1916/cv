// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this page, not copied from any problem statement.
// Six inputs serve all eight edge-case scenes; two scenes reuse an input to examine a different property of it.
export const edgeExamples = {
  empty: '',
  loneCloser: ']',
  loneOpener: '{',
  typeMismatch: '{(}',
  crossedPairs: '{[(]}',
  nested: '{[{}]}',
}

// Implementation scenes: each one shows the trace frames of one trace phase from algorithm.js.
const FRAME_PHASES = {
  'impl-init': ['init'],
  'impl-read': ['check'],
  'impl-closer-check': ['is_closing'],
  'impl-match': ['match'],
  'impl-pop': ['pop'],
  'impl-opener-check': ['is_opening'],
  'impl-push': ['push'],
  'impl-invalid': ['invalid'],
  'impl-valid': ['valid'],
}

const TEXT = {
  'input-output': 'The input is a string made only of the characters ( ) [ ] { }. The output is true when the brackets are well formed, and false otherwise. The visual shows at most 200 characters, although the solver accepts a longer string.',
  'expected-answer': 'For the current string, the answer is the boolean shown below. It depends only on whether every opener is closed by the matching kind of bracket, in the right order. The steps that follow show how the check reaches that answer.',
  'rule-closer-newest': 'Every closing bracket must match the most recent opener that is still unmatched, not just any opener of the same kind. A closer that meets a different opener on top has nothing valid to pair with. This ordering rule is what makes nesting work.',
  'intuition-lifo': 'The newest unmatched opener is the one a closer must pair with first. A stack gives exactly that order: the last item pushed is the first item popped. Older openers wait underneath until the newer ones are closed.',
  'intuition-closer-lookup': 'Each closer has exactly one opener that can pair with it: ) with (, ] with [, and } with {. Keeping that lookup in mind means a closer only needs to compare against one value. The question becomes a single comparison at each step.',
  'intuition-fail-fast': 'Once a closer fails to match the top, no later character can repair the order. The string is already invalid, so the answer can be false immediately. Reading the rest would not change that result.',
  'alt-pair-removal': 'One option deletes adjacent matching pairs such as () or [] until none remain. A string is valid when nothing is left. It is easy to state, but each round rescans the string, so the worst case costs about n squared steps.',
  'alt-single-counter': 'Another option counts openers and closers without remembering their kinds. That works for a single bracket type, but it cannot tell that ( and ] fail to pair. The counter ignores the order and the kind, so it is not enough here.',
  'alt-brute-force-scan': 'For each opener, one option scans forward to find its closer and checks the bracket in between. This is correct but repeats the scan from many starting points. The cost again grows with the square of the length.',
  'chosen-strategy': 'Use a stack: push each opener, and let each closer match and pop the top. Each character is read once and each push or pop is constant work. The stack also explains the answer, because leftover openers are exactly what remains on it at the end.',
  'walkthrough': 'The full trace replays every frame in order, from the empty stack to the final answer. Use it to check how the stack changes after each character. The highlighted line in the pseudocode matches the operation shown in each frame.',
}

const EDGE = {
  'edge-empty': 'An empty string has no brackets, so there is nothing to leave unmatched. The stack stays empty from start to finish, and the answer is true. The solver accepts this boundary case even though the problem’s stated lengths start at one.',
  'edge-lone-closer': 'The string ] has a closer and no opener before it. When it is read, the stack is empty, so there is nothing for it to match. The answer is false as soon as that closer is read.',
  'edge-lone-opener': 'The string { has one opener and no closer. It is pushed and never popped, so the stack still holds it at the end. A leftover opener means the answer is false, even though every character was read.',
  'edge-type-mismatch': 'In {(} the closer } needs { on top, but the top is (. The kinds differ, so the pairs cannot be matched. Brackets of the same count but different kinds are still invalid.',
  'edge-crossed-pairs': 'In {[(]} the closer ] needs [, but the top is (, which was opened after [. The pairs overlap instead of nesting, so the answer is false. This is the case that a simple count of each kind cannot catch.',
  'edge-nested-pairs': 'In {[{}]} each pair sits inside the next: { contains [, which contains {}. Each closer meets exactly the opener it needs on top, so the answer is true. Nesting is valid, and the stack unwinds in reverse order.',
  'edge-unclosed-tail': 'This is the same string as the lone opener, now examined for the final check rather than the mismatch. Every character can be read without a mismatch, but the stack still holds an opener. The answer depends on the stack being empty at the end, not only on the reads succeeding.',
  'edge-stack-empty-at-end': 'The same nested string ends with an empty stack, because every opener found its closer. The final check is a test of that emptiness. An empty stack at the end, with no earlier mismatch, is what makes the answer true.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `This operation does not run for the current string, so no frame shows it. ${scene.title} is skipped when the input never reaches this phase.` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
