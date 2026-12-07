// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching strings for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  empty: '',
  onlyOpen: '(((',
  onlyClose: ')))',
  nested: '(())',
  adjacent: '()()()',
  brokenByClose: '())(())',
  unclosedOpen: '(()',
}

// Expected longest lengths for the strings above, checked by the node tests against a brute-force oracle.
export const edgeAnswers = {
  empty: 0,
  onlyOpen: 0,
  onlyClose: 0,
  nested: 4,
  adjacent: 6,
  brokenByClose: 4,
  unclosedOpen: 2,
}

// The string the rule scene draws: two valid spans of different lengths.
export const RULE_EXAMPLE = '(()))()'

// Which authored string each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-empty': 'empty',
  'edge-only-open': 'onlyOpen',
  'edge-only-close': 'onlyClose',
  'edge-nested': 'nested',
  'edge-adjacent': 'adjacent',
  'edge-broken-by-close': 'brokenByClose',
  'edge-unclosed-open': 'unclosedOpen',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'start-stack': ['init'],
  'read-open': ['check', 'push_open'],
  'read-close': ['check_close', 'pop'],
  'new-base': ['stack_empty', 'push_current'],
  'measure-span': ['calculate_len'],
  'return-best': ['done'],
}

const TEXT = {
  'input-output': 'The input is a string made only of opening and closing round brackets. The output is one number: the length of the longest contiguous part that is a well-formed bracket sequence. The string itself does not change.',
  'expected-answer': 'For the current input, the expected length is shown below. A length of 0 means no two neighbouring characters can even form a pair. Every well-formed part has an even length.',
  'rule-matched-span': 'A span counts only when every opening bracket inside it is closed inside it, in the right order. The span must be one unbroken piece of the string. In this example the longest such piece has length 4, and a shorter one follows it.',
  'edge-empty': 'An empty string has no characters at all. There is nothing to match, so the answer is 0.',
  'edge-only-open': 'When every character is an opening bracket, none of them is ever closed. No span is valid, so the answer is 0.',
  'edge-only-close': 'When every character is a closing bracket, each one has nothing to match. Each becomes a new base, and the answer is 0.',
  'edge-nested': 'Pairs may sit inside other pairs. Here the inner pair closes first and the outer pair closes last, so the whole string of length 4 is valid.',
  'edge-adjacent': 'Valid pairs that sit side by side join into one longer span. Three pairs in a row give one span of length 6. The base index makes this work, because every pair measures back to the same base.',
  'edge-broken-by-close': 'An unmatched closing bracket splits the string. Nothing that ends after it can reach back across it. The span after the break has length 4, which beats the span of 2 before it.',
  'edge-unclosed-open': 'An opening bracket that is never closed stays on the stack. Later spans measure back to it instead of to the start. Here only the inner pair of length 2 is valid.',
  'stack-of-indices': 'Keep positions on the stack instead of the bracket characters. A position tells exactly where an unmatched opening bracket sits. Subtracting positions then gives a span length directly.',
  'base-index': 'The bottom of the stack holds the position just before the current valid region. It starts as -1, before the first character. An unmatched closing bracket replaces it, because no valid span can cross that bracket.',
  'measure-on-match': 'Each time a closing bracket is matched, the span from the new stack top to this position is valid. Its length is this position minus the top. The best length seen so far is kept.',
  'check-every-substring': 'One approach tests every start and end position and checks whether that substring is well formed. It is correct because it looks at every candidate. The work grows with the cube of the length, which is far too slow for long strings.',
  'dp-ending-here': 'Another approach stores, for each position, the longest valid span that ends there. Each value is built from earlier values in one pass. It is linear, but the rules for joining pairs are easy to get wrong.',
  'index-stack': 'The third approach scans once with a stack of positions and a base. Matching pops the stack, and every match measures a span. Each character is pushed and popped at most once.',
  'chosen-strategy': 'Use the index stack with a base, scanning the string once from left to right. Each character costs a constant amount of work, so the time is linear. The stack holds at most one position per character.',
}

const IMPLEMENTATION_TEXT = {
  'start-stack': 'Before reading anything, the stack holds only the base -1 and the best length is 0.',
  'read-open': 'An opening bracket waits for a later match, so its position is pushed.',
  'read-close': 'A closing bracket pops the most recent unmatched opening position.',
  'new-base': 'The pop left the stack empty, so this closing bracket had no partner and becomes the new base.',
  'measure-span': 'The match leaves a position on the stack, so the span back to it is valid.',
  'return-best': 'Every character has been read, so the best length is the answer.',
}

const MISSING_TEXT = {
  'read-open': 'The current input has no opening bracket, so nothing is ever pushed for a match. Every character is handled as a closing bracket instead.',
  'read-close': 'The current input has no closing bracket, so nothing is ever popped. No span can be measured.',
  'new-base': 'Every closing bracket in the current input finds a partner, so the base never moves. All spans measure back to the first base.',
  'measure-span': 'No closing bracket in the current input is matched, so no span is measured. The best length stays 0.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
    return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? 'This step does not run for the current input. The next scene continues the same trace.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
