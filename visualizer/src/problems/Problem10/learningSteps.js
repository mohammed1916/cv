// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js';

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  emptyText: { text: '', pattern: 'x*y*' },
  zeroCopies: { text: 'acd', pattern: 'ab*cd' },
  manyCopies: { text: 'wwwwz', pattern: 'w*z' },
  dotAny: { text: 'lamp', pattern: '.*' },
  dotNeedsOne: { text: '', pattern: '.' },
  wholeText: { text: 'abcd', pattern: 'abc' },
};

// Implementation scenes map one-to-one onto trace phases, so each scene narrates only its own frames.
const PHASE_SCENES = {
  'init-table': 'init',
  'check-cell': 'check',
  'star-check': 'star_check',
  'star-zero': 'star_zero',
  'star-multi': 'star_multi',
  'star-result': 'star_result',
  'char-test': 'char_or_dot',
  'char-result': 'char_result',
  'done-return': 'done',
};

const TEXT = {
  'problem-input-output': 'The input is a text of lowercase letters and a pattern of lowercase letters, dots and stars. The output is true when the pattern matches the entire text, and false otherwise.',
  'problem-expected-answer': 'The answer depends on the whole text, not on any prefix of it. A pattern that matches only the beginning of the text still returns false.',
  'rule-star-binds': 'A star never stands alone: it always modifies the token directly before it. The pair "letter or dot, then star" is treated as one unit that can repeat or disappear.',
  'intuition-prefixes': 'Ask the same question for every prefix of the text and every prefix of the pattern. Each answer is small, and the full question is the last answer in the grid.',
  'intuition-last-token': 'Look at the last token of the pattern. If it is a plain token, it must match the last text character and the rest must match the text before it.',
  'intuition-star-choice': 'A starred token has two options: drop it entirely, or let it absorb one more matching character and stay available. Both options are checked, and either one can succeed.',
  'alt-recursion': 'A recursive search tries both options at each star and walks the pattern from left to right. It is correct, but the same text and pattern positions can be revisited many times.',
  'alt-expand': 'Expand every starred token into a set of possible strings, then test each expansion. The number of expansions grows quickly with the number of stars, so this is slow.',
  'alt-table': 'Fill a table of prefix answers from the top-left corner outward. Each cell reads only cells already computed, so every state is handled once.',
  'chosen-table': 'Use the prefix table. It handles the star choice in constant work per cell, and the total work is the number of cells in the grid.',
  'edge-empty-text': 'Here the text is empty, and the pattern only has starred tokens. Each starred token can be dropped, so the empty text still matches.',
  'edge-zero-copies': 'A starred token in the middle of the pattern can match zero copies, so the cells skip that token and continue with the rest.',
  'edge-many-copies': 'One starred token can absorb several matching characters in a row. Each extra copy is one more step down the table.',
  'edge-dot-any': 'A dot matches any single character, and a starred dot can match any run of characters.',
  'edge-dot-needs-one': 'A plain dot needs exactly one character to match. With empty text there is nothing to consume, so the answer is false.',
  'edge-whole-text': 'The pattern must consume the whole text. A matching prefix of the text is not enough when characters remain unmatched.',
  'edge-star-single-token': 'A star applies to one token only. The letter before the star repeats, and the token after the star is matched separately.',
  'edge-star-only-pattern': 'A pattern made only of starred tokens can match empty text, because every starred token may be dropped.',
};

const EDGE_EXAMPLE = {
  'edge-empty-text': 'emptyText',
  'edge-zero-copies': 'zeroCopies',
  'edge-many-copies': 'manyCopies',
  'edge-dot-any': 'dotAny',
  'edge-dot-needs-one': 'dotNeedsOne',
  'edge-whole-text': 'wholeText',
  'edge-star-single-token': 'zeroCopies',
  'edge-star-only-pattern': 'emptyText',
};

const verdict = result => (result ? 'true' : 'false');

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id];
  if (phase) {
    if (!run) return [];
    const steps = run.frames.filter(frame => frame.phase === phase);
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }));
    return [{ title: scene.title, narration: `This input never reaches the "${phase}" phase, so this scene has no beat to show.` }];
  }
  const exampleKey = EDGE_EXAMPLE[scene.id];
  if (exampleKey) {
    const example = edgeExamples[exampleKey];
    const result = buildTrace(example).result;
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For text "${example.text}" and pattern "${example.pattern}" the answer is ${verdict(result)}.` }];
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
