// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching paths for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  rootOnly: '/',
  trailing: '/notes/',
  doubleSlash: '/x//y',
  currentDot: '/./src/.',
  parentAtRoot: '/../a',
  climbPastRoot: '/a/b/../../..',
  dotsName: '/a/.../b',
  hiddenName: '/.cache/../logs',
}

// Expected canonical paths for the examples above, checked by the node tests against an independent oracle.
export const edgeAnswers = {
  rootOnly: '/',
  trailing: '/notes',
  doubleSlash: '/x/y',
  currentDot: '/src',
  parentAtRoot: '/a',
  climbPastRoot: '/',
  dotsName: '/a/.../b',
  hiddenName: '/logs',
}

// Which authored example each edge scene draws.
export const EDGE_BY_SCENE = {
  'edge-root-only': 'rootOnly',
  'edge-trailing-slash': 'trailing',
  'edge-double-slash': 'doubleSlash',
  'edge-current-dot': 'currentDot',
  'edge-parent-at-root': 'parentAtRoot',
  'edge-climb-past-root': 'climbPastRoot',
  'edge-dots-name': 'dotsName',
  'edge-hidden-name': 'hiddenName',
}

// Authored path for the rule scene: one piece of every kind.
export const RULE_EXAMPLE = '/a/./b/../c//'

// The trace of an authored example, built by the same solver the walkthrough uses.
export const exampleTrace = path => buildTrace(parseInput(path))

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'impl-split': ['split', 'init'],
  'impl-skip': ['skip'],
  'impl-pop': ['pop'],
  'impl-push': ['push'],
  'impl-join': ['done'],
}

const TEXT = {
  'input-output': 'The input is one absolute path that starts with a slash. The output is the same location written in canonical form. The visual splits the path into pieces and keeps a stack of directory names.',
  'expected-answer': 'The canonical path starts with one slash and has exactly one slash between names. It never ends with a slash unless it is the root itself. The answer for the current input is shown below.',
  'rule-piece-meaning': 'After splitting at every slash, each piece has one meaning. An empty piece or a single dot changes nothing, a double dot goes up one level, and any other text is a directory name. Going up from the root stays at the root.',
  'edge-root-only': 'A path made of a single slash is already the root. Splitting it gives two empty pieces, and both are skipped. The answer is a single slash.',
  'edge-trailing-slash': 'A trailing slash leaves an empty piece at the end. That piece is skipped, so the answer has no trailing slash.',
  'edge-double-slash': 'Two slashes in a row leave an empty piece between them. That piece is skipped, so the answer has a single slash between the two names.',
  'edge-current-dot': 'A single dot means the current directory. Both dots in this path are skipped. Only the name src is pushed onto the stack.',
  'edge-parent-at-root': 'A double dot at the start has no directory to remove. The stack stays empty for it, and the name after it is pushed as usual.',
  'edge-climb-past-root': 'The first two double dots remove b and then a. The third one finds an empty stack and is ignored. The answer is the root.',
  'edge-dots-name': 'Three dots form an ordinary directory name. Only a piece that is exactly one dot or exactly two dots is special. The answer keeps the three-dot name.',
  'edge-hidden-name': 'A name that begins with a dot is still an ordinary name. It is pushed, and the double dot after it removes it again. The answer keeps only logs.',
  'intuition-stack-top': 'A double dot only removes the most recent directory that is still open. The directories below it are untouched. A stack gives exactly this last-in, first-out behaviour.',
  'intuition-one-pass': 'Each piece is read once, from left to right. The decision for a piece needs only the piece itself and the top of the stack. No piece is read a second time.',
  'intuition-join-at-end': 'When the pieces run out, the stack holds the open directories from the root downward. Joining them with single slashes and adding one slash in front gives the canonical path. An empty stack gives the root.',
  'alt-repeated-rewrite': 'One approach rewrites the text again and again: collapse double slashes, delete single-dot pieces, and remove a name followed by a double dot. Each rewrite can expose a new pattern, so the text may be scanned many times. The order of the rules is easy to get wrong.',
  'alt-scan-backwards': 'Another approach reads the pieces from right to left with a count of pending double dots. Each name either cancels one pending double dot or is kept. It is also one pass, but the reasoning is harder to follow.',
  'alt-stack': 'The third approach reads pieces from left to right and keeps a stack of names. Names are pushed, double dots pop, and everything else is skipped. Each piece is handled once.',
  'chosen-strategy': 'The stack approach is chosen because every piece is handled once with a simple rule. Time grows with the length of the path, and the stack holds at most one entry per piece. The implementation scenes follow this method on the current input.',
}

const MISSING = 'The current input has no piece of this kind, so this step does not run. The next scene continues the same trace.'

// One beat per real trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step, frame: step }))
    return [{ title: scene.title, narration: MISSING }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
