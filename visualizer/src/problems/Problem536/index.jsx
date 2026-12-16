import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/construct-binary-tree-from-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ConstructBinaryTreeFromStringScene from './ConstructBinaryTreeFromStringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '536',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree string (digits, "-", "(" and ")")',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for a string of length n, since each character is read once. Space is O(h) for the stack of open nodes, plus the tree itself.',
  question: 'Rebuild a binary tree from a string: a signed root value, then up to two parenthesised child groups, each with the same format.',
  approaches: [
    { name: 'Stack of open nodes', intuition: 'Read each value as a node and attach it to the open group of the node on top of the stack, then push it. A closing parenthesis pops the node whose group just ended, and an empty group leaves that child absent.', time: 'O(n)', space: 'O(h)' },
  ],
}

function ConstructBinaryTreeFromStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ConstructBinaryTreeFromStringScene run={run} step={step} />} />
}

export default withProblemStory(ConstructBinaryTreeFromStringVisualizer, storyGuide);
