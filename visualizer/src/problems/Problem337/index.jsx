import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/house-robber-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import HouseRobberIIIScene from './HouseRobberIIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '337',
  intuition: 'We visit the tree bottom-up and repeat at each node until the root has been decided.',
  parse: parseInput,
  build: values => assertWorkspaceRun(algorithm, buildTrace(values)),
  inputLabel: 'Tree (level-order JSON, null for missing; at most 31 entries here)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.inputs) })),
  complexity: 'Time O(n) for n nodes, since each node is visited once. Space O(h) for the recursion, where h is the tree height.',
  question: 'Given a binary tree of house values, choose houses to rob so that no two directly linked houses are both robbed, and maximise the total.',
  approaches: [
    { name: 'Postorder pair DP', intuition: 'For each node keep two results: the best total if it is robbed (so both children are skipped) and the best total if it is skipped (so each child is free).', time: 'O(n)', space: 'O(h)' },
  ],
}

function HouseRobberIIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <HouseRobberIIIScene run={run} step={step} />} />
}

export default withProblemStory(HouseRobberIIIVisualizer, storyGuide);
