import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/most-frequent-subtree-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import MostFrequentSubtreeSumScene from './MostFrequentSubtreeSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '508',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order tree list (null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: `Time is O(n) for n nodes: each node is visited once and its sum is counted once. Space is O(n) for the recursion stack and the counts. The walkthrough is capped at ${VISUAL_LIMIT} nodes because each step stores a full snapshot.`,
  question: 'For a binary tree, a subtree sum is the total of the values in the subtree rooted at one node. Return the sum or sums that occur most often.',
  approaches: [
    { name: 'Post-order DFS with a frequency map', intuition: 'Compute each subtree sum from its children first, count it in a map, then return every sum that has the highest count.', time: 'O(n)', space: 'O(n)' },
  ],
}

function MostFrequentSubtreeSumVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <MostFrequentSubtreeSumScene run={run} step={step} />} />
}

export default withProblemStory(MostFrequentSubtreeSumVisualizer, storyGuide);
