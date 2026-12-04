// Pure narration and example data for the guided story. No JSX here, so node tests can import it directly.

// Authored examples (not taken from any statement). Edge scenes reuse these inputs, so the list stays at six.
export const EXAMPLES = [
  { label: 'Mixed nesting', input: '2*(3+(4-1)*(5))' },
  { label: 'Deep chain', input: '((((1))))+(2)' },
  { label: 'No groups', input: '12*3+4' },
  { label: 'Single character', input: '7' },
  { label: 'Sibling groups', input: '(1+2)*(3-4)' },
  { label: 'Spaces and operators', input: '  ((5)) / 2 - 1  ' },
];

// Each edge scene names the input that demonstrates it.
export const EDGE_EXAMPLES = {
  'edge-no-groups': '12*3+4',
  'edge-deep-chain': '((((1))))+(2)',
  'edge-separate-groups': '(1+2)*(3-4)',
  'edge-single-character': '7',
  'edge-spacing-and-operators': '  ((5)) / 2 - 1  ',
};

const TEXT = {
  'input-output': 'You receive one string that is an arithmetic expression made of digits, + - * /, spaces and round parentheses. The answer is one number: the largest count of parentheses that are open at the same moment. Nothing else is returned.',
  'expected-answer': 'In 2*(3+(4-1)*(5)) the group before 3 opens first, and the group before 4 opens inside it. Two groups are open at the deepest point, so the answer is 2. Groups that appear one after another do not add up.',
  'req-characters': 'Only digits, + - * /, spaces and parentheses are allowed. Any letter or other symbol is rejected before the trace starts. Operators and spaces never change depth, because only parentheses do.',
  'req-balanced': 'Every opening parenthesis needs a closing partner, and no closing one may appear before its opening partner. The parser checks this before the walk and reports an error otherwise. So the walk only ever sees a depth that starts and ends at zero.',
  'req-peak-not-final': 'The answer is the highest depth reached, not the depth at the end. A balanced string always finishes at depth zero, so the final depth says nothing about how deep the groups went. The walk has to remember the peak as it goes.',
  'edge-no-groups': 'Take 12*3+4, which has no parentheses at all. The depth never rises above zero, so the answer is 0. No special case is needed, because the best value starts at 0 and simply stays there.',
  'edge-deep-chain': 'Take ((((1))))+(2): four parentheses open one inside another before the digit 1. The depth climbs to 4 and then falls back, so the answer is 4. The later group (2) is shallower and does not change the peak.',
  'edge-separate-groups': 'Take (1+2)*(3-4): two groups sit side by side, and neither is inside the other. Each reaches depth 1 and then closes, so the answer is 1, not 2. Sibling groups share the same maximum depth.',
  'edge-single-character': 'Take the single character 7. There is no parenthesis, so the walk never leaves depth 0 and the answer is 0. This is the smallest legal input, and the same loop handles it without any change.',
  'edge-spacing-and-operators': 'Take ((5)) / 2 - 1 with spaces at both ends. The spaces, the slash and the minus sign are other characters, so they leave depth alone. The two open parentheses set the answer to 2.',
  'running-depth': 'Read the string from left to right and keep one number called depth. Each "(" adds one, each ")" subtracts one, and every other character changes nothing. At any point depth says how many groups are open right now.',
  'peak-update': 'Depth alone is not the answer, so keep a second number called best. Whenever an opening parenthesis raises depth, compare the new depth with best and keep the larger value. Only opening parentheses can create a new maximum.',
  'close-lowers': 'A closing parenthesis leaves the innermost open group, so depth drops by one. It does not touch best, because that group\'s depth was recorded when it opened. The scan therefore only checks the maximum on the opening step.',
  'prefix-recount': 'One approach measures the depth of every prefix from the start and keeps the largest value. It is correct, but each prefix is scanned again, so it costs O(n^2) time for n characters. The answer matches the counter approach with far more work.',
  'stack-of-open': 'Another approach pushes a marker on each "(" and pops one on each ")". The stack size is always the current depth, so the largest size seen is the answer. It works, but it stores n markers of space when a single number would do.',
  'depth-counter': 'The depth counter keeps one integer for depth and one for best. It reads each character once, so it takes O(n) time and O(1) space. The stack markers carry no information beyond their count, so a counter is enough.',
  'chosen-depth-counter': 'Choose the single-pass depth counter. It is the simplest correct method: one scan, two integers, and no stored markers. The implementation below follows this choice.',
};

const PHASE_REASON = {
  start: 'The scan has not read any character yet, so both counters start at zero.',
  other: 'A digit, operator or space is not a parenthesis, so the scan leaves both counters alone.',
  open: 'An opening parenthesis puts the walk one level deeper, so depth goes up by one.',
  close: 'A closing parenthesis leaves one level, so depth goes down by one and best is unchanged.',
  done: 'When the scan ends, the best value seen along the way is the answer.',
};

const SKIPPED = 'No character in this input triggers this phase. The walk moves past it, so the trace continues to the next phase.';

// Implementation scenes are named trace-<phase>, one per phase in algorithm.js.
export const TRACE_PHASES = ['start', 'other', 'open', 'close', 'done'];

export function getLearningSteps({ scene, run }) {
  const id = scene.id;
  if (id.startsWith('trace-')) {
    if (!run) return [];
    const phase = id.slice('trace-'.length);
    const frames = run.frames.filter(frame => frame.phase === phase);
    if (!frames.length) return [{ title: scene.title, narration: SKIPPED, step: null }];
    return frames.map(step => ({
      title: scene.title,
      narration: [PHASE_REASON[phase], step.message].join(' '),
      step,
    }));
  }
  const text = TEXT[id];
  return text ? [{ title: scene.title, narration: text, step: null }] : [{ title: scene.title, narration: scene.title, step: null }];
}
