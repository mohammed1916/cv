import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/k-diff-pairs-in-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KDiffPairsInArrayScene from './KDiffPairsInArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '532',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Input (JSON object with nums and k)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  complexity: 'Time is O(n) expected with a hash table: one pass to count and one pass over the distinct values. Space is O(n) for the frequency table.',
  question: 'Count the unique pairs of values whose absolute difference is exactly k. A pair is counted once no matter how many times its values repeat.',
  approaches: [
    { name: 'Frequency table and partner lookup', intuition: 'Count every value, then for each distinct value check whether value + k exists. When k is 0, a value must appear at least twice.', time: 'O(n)', space: 'O(n)' },
  ],
};

function KDiffPairsInArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <KDiffPairsInArrayScene run={run} step={step} />} />;
}

export default withProblemStory(KDiffPairsInArrayVisualizer, storyGuide);
