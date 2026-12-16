import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/interleaving-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InterleavingStringScene from './InterleavingStringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '97',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON with s1, s2 and s3 (lowercase letters)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ s1: example.s1, s2: example.s2, s3: example.s3 }),
  })),
  intuition: 'We fill one table cell at a time, reusing earlier cells, and repeat until the bottom-right cell gives the answer.',
  complexity: 'Time is O(m × n) for the two lengths m and n. Space is O(m × n) for the table; it can be reduced to one row.',
  question: 'Decide whether s3 can be built by splitting s1 and s2 into pieces and merging them while keeping the order inside each string.',
  approaches: [
    { name: '2D reachability DP', intuition: 'Let dp[i][j] say whether the first i characters of s1 and first j of s2 can fill the first i+j characters of s3; each cell comes from the cell above or the cell to the left.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
};

function InterleavingStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <InterleavingStringScene run={run} step={step} />} />;
}

export default withProblemStory(InterleavingStringVisualizer, storyGuide);
