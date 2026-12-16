import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/291.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordPatternIIScene from './WordPatternIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '291',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Pattern, a space, then the text',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input.join(' ') })),
  complexity: 'Worst case is exponential in the pattern length, because each letter may take any of O(n) pieces. The recursion keeps one mapping and one used-set, so the extra space is O(pattern length + text length).',
  question: 'Decide whether the text can be cut into pieces so that the pattern letters, read in order, pick out one-to-one pieces: equal letters take equal pieces and different letters take different pieces.',
  intuition: 'We do this step and repeat it until every letter has a piece, or until no piece works. Each letter takes the next piece of text, and a failed choice is undone so a longer piece can be tried.',
  approaches: [
    { name: 'Backtracking with a mapping', intuition: 'For each letter, try every piece that starts at the current position. Reuse a known piece when a letter already has one, and undo the choice when the rest of the text cannot be matched.', time: 'Exponential in the pattern length', space: 'O(pattern + text)' },
  ],
}

function WordPatternIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordPatternIIScene run={run} step={step} />} />
}

export default withProblemStory(WordPatternIIVisualizer, storyGuide);
