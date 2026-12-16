import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/285.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InorderSuccessorScene from './InorderSuccessorScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '285',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: [treeLevelOrder, target]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(h) for a tree of height h, so O(n) in the worst case and O(log n) when balanced. Space is O(1) because the walk keeps only the current node and the candidate.',
  question: 'Given a binary search tree and a target key, find the node with the smallest key that is greater than the target, or report that none exists.',
  intuition: 'Test each node against the target. A node larger than the target is a candidate, and any smaller candidate must sit in its left subtree; otherwise the answer lies to the right.',
  approaches: [
    { name: 'Walk from the root', intuition: 'Every node larger than the target is a possible successor. Keep the smallest such node and move left to look for smaller ones; otherwise move right.', time: 'O(h)', space: 'O(1)' },
  ],
}

function InorderSuccessor() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <InorderSuccessorScene run={run} step={step} />} />
}

export default withProblemStory(InorderSuccessor, storyGuide);
