import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/shortest-word-distance-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ShortestWordDistanceIiiScene from './ShortestWordDistanceIiiScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '245',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: [words, word1, word2] (word1 may equal word2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time O(n) for one pass over n words. Space O(1) beyond the input: only two latest positions and the best gap are kept.',
  intuition: 'We do this step and repeat it until the last word is read, keeping only the latest position of each query role.',
  question: 'Given a word list and two query words, return the smallest number of positions between two occurrences that match the query. When both query words are the same, the two occurrences must be different positions.',
  approaches: [
    { name: 'Single pass with latest positions', intuition: 'Remember the latest index of each query role. For equal words, the role collapses to one latest index, so each new occurrence pairs with the previous one.', time: 'O(n)', space: 'O(1)' },
    { name: 'Compare all pairs of indices', intuition: 'Test every pair of distinct indices and keep the smallest gap whose words match the query.', time: 'O(n^2)', space: 'O(1)' },
  ],
}

function ShortestWordDistanceIiiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ShortestWordDistanceIiiScene run={run} step={step} />} />
}

export default withProblemStory(ShortestWordDistanceIiiVisualizer, storyGuide);
