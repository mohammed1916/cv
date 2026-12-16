import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--384.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ShuffleArrayScene from './ShuffleArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '384',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array of distinct integers (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Shuffle takes O(n) time and O(n) extra space for the saved original copy. Each swap uses one random draw.',
  question: 'Design a structure that holds an array, returns a random permutation of it, and can restore the original order.',
  approaches: [
    { name: 'Fisher-Yates from the end', intuition: 'Walk i from the last index down to 1, swap array[i] with a random j in [0, i]. Every ordering is equally likely.', time: 'O(n) per shuffle', space: 'O(n)' },
  ],
}

function ShuffleArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ShuffleArrayScene run={run} step={step} />} />
}

export default withProblemStory(ShuffleArrayVisualizer, storyGuide);
