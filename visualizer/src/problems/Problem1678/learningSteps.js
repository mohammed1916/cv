// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored inputs for the edge-case scenes. They are written for this visualizer, not taken from any statement.
export const edgeExamples = {
  onlyLetters: 'GGG',
  onlyPairs: '()()()',
  singleAl: '(al)',
}

// Which authored input each edge scene demonstrates.
export const edgeSceneExample = {
  'edge-only-letters': 'onlyLetters',
  'edge-only-pairs': 'onlyPairs',
  'edge-single-al': 'singleAl',
}

// Split a command into whole tokens so each token is handled as one unit.
export function tokenize(command) {
  return command.match(/\(al\)|\(\)|G/g) || []
}

// One sentence per trace phase, added after the frame's own message to explain why the step matters.
const PHASE_SENTENCE = {
  start: 'Every later step reads the command from this position onward.',
  read: 'The first character decides the token: G is one character, while an opening bracket always begins either () or (al).',
  emit: 'The output gets the text for this token, and the position moves forward by the token length so nothing is read twice.',
  done: 'Nothing is left to read, so the collected pieces form the answer.',
}

// Implementation scenes: each one replays the trace frames of one phase.
const PHASE_SCENES = {
  'phase-start': 'start',
  'phase-read': 'read',
  'phase-emit': 'emit',
  'phase-done': 'done',
}

const TEXT = {
  'input-format': 'The command is a JSON string made only of the tokens G, (), and (al). Each token is read as one unit, so the command is a sequence of those three pieces.',
  'output-format': 'The answer is one string made by replacing each token with its meaning, in the same left-to-right order. The visualizer builds that string as the trace runs.',
  'token-meanings': 'G stands for the letter G. The pair () becomes the letter o, and the four-character token (al) becomes the two letters al. Nothing else is a valid token.',
  'whole-tokens': 'A bracket is never read alone: an opening bracket is always the start of () or (al). Reading the character after it tells the two apart.',
  'order-kept': 'Output pieces appear in the same order as their tokens, so nothing is rearranged. A later token never changes an earlier piece.',
  'one-pass': 'Each character is consumed once, and the position jumps by the token length. The work therefore grows linearly with the length of the command.',
  'length-cap': 'The input check allows at most 100 characters, which keeps the trace short enough to follow. A longer command is rejected with a message.',
  'edge-only-letters': 'A command made only of G tokens is returned unchanged, because G maps to G. The position still moves one character at a time until the end.',
  'edge-only-pairs': 'A command of empty pairs gives one letter o per pair. Each pair is two characters, so the position moves by two each time.',
  'edge-single-al': 'A single (al) token is the shortest case that uses the four-character token. Its output is the two letters al and nothing else.',
  'edge-empty-rejected': 'An empty string contains no token, so the input check rejects it before any step runs. The visualizer shows the message instead of a trace.',
  'idea-read-by-position': 'Think of a cursor that sits on one character of the command. The character under the cursor decides the next token, and the output grows by that token’s meaning.',
  'idea-lookahead': 'An opening bracket is ambiguous by itself, so the character after it decides the token. A close bracket next means (), and any letter next means (al).',
  'idea-advance-by-length': 'After a token is handled, the cursor jumps forward by its length: one for G, two for (), and four for (al). No token is revisited, so nothing is read twice.',
  'alt-global-replace': 'Replace every () with o, then every (al) with al. This works because the two multi-character tokens never overlap, so the order of the replacements does not change the result.',
  'alt-token-map': 'Split the command into whole tokens with a pattern, then look each token up in a table. This is also correct and easy to read, but it builds a full token list before producing any output.',
  'alt-character-state': 'Walk the characters with a small state machine that remembers whether an opening bracket is waiting for its partner. It works, but it needs more bookkeeping than the cursor-and-length version.',
  'chosen-scan': 'Use the cursor with lookahead: one pass, the output built as you go, and no intermediate token list. The three token rules map directly onto three branches.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_SENTENCE[phase]}`, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
