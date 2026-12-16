import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-increasing-path.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestIncreasingPathScene from './LongestIncreasingPathScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '329',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON matrix: array of rows, for example [[9,9,4],[6,6,8],[2,1,1]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matrix) })),
  complexity: 'Time is O(m·n): each cell is expanded once and then read from memo, with four neighbour checks per cell. Space is O(m·n) for memo plus the recursion stack.',
  question: 'Given a grid of integers, find the length of the longest path that moves up, down, left or right, where each step goes to a strictly larger value.',
  approaches: [
    { name: 'Memoized DFS from every cell', intuition: 'The longest path from a cell depends only on its larger neighbours, so cache each cell’s answer and reuse it.', time: 'O(m·n)', space: 'O(m·n)' },
    { name: 'Largest values first', intuition: 'Process cells from largest to smallest value; each cell then reads answers that are already final. Used as the test oracle.', time: 'O(m·n·log(m·n))', space: 'O(m·n)' },
  ],
};

function LongestIncreasingPathVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestIncreasingPathScene run={run} step={step} />} />;
}

export default withProblemStory(LongestIncreasingPathVisualizer, storyGuide);
