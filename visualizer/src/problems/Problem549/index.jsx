import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-tree-longest-consecutive-sequence-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import BTLongestConsecutiveIIScene from './BTLongestConsecutiveIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  intuition: 'We do this step and repeat it on each node in post-order until every node has its rising and falling chains, then take the best path.',
  number: '549',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Tree in level order, nulls for gaps (trace up to ${VISUAL_LIMIT} nodes)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.tree })),
  complexity: 'Time is O(n) with one post-order walk and a constant number of checks per child pair. Space is O(h) for the recursion, where h is the tree height.',
  question: 'In a binary tree, find the most nodes on a simple path whose values rise by one at every step, or fall by one at every step. The path may bend at one node.',
  approaches: [
    { name: 'Post-order DFS with rising and falling chains', intuition: 'Each node knows the longest rising and falling chains going down. A path that bends at a node joins one falling arm and one rising arm through the node.', time: 'O(n)', space: 'O(h)' },
  ],
}

function BTLongestConsecutiveIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BTLongestConsecutiveIIScene run={run} step={step} />} />
}

export default withProblemStory(BTLongestConsecutiveIIVisualizer, storyGuide);
