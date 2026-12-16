import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--221.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaximalSquareScene from './MaximalSquareScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '221',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Binary matrix as a JSON array of rows of "0" and "1"',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify(example.input),
  })),
  complexity: 'Time is O(m × n) for an m × n matrix. Space is O(m × n) for the dp table (it can be reduced to one row).',
  question: 'Given a grid of "0" and "1" cells, find the largest square made only of "1" cells and return its area.',
  intuition: 'We do this step and repeat it until every cell has been visited. Each "1" cell asks its top, left and diagonal neighbours how large a square they support, then adds itself.',
  approaches: [
    { name: 'Square dynamic programming', intuition: 'The largest square ending at a cell is one more than the smallest of the squares ending at its top, left and diagonal neighbours.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
};

function MaximalSquareVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaximalSquareScene run={run} step={step} />} />
}

export default withProblemStory(MaximalSquareVisualizer, storyGuide);
