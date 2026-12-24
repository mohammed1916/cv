import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/delete-node-in-a-linked-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DeleteNodeScene from './DeleteNodeScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '237',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Chain as JSON: {"list": [...], "node": value}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ list: example.input[0], node: example.input[1] }),
  })),
  intuition: 'The node cannot reach the node before it, so the list cannot be relinked from behind. Instead, copy the next node into this one and skip the next node. The chain then reads as if this node had been removed.',
  complexity: 'Time is O(1): one value copy and one pointer change, no traversal. Space is O(1).',
  question: 'Delete a node from a singly linked list when you are given only that node (not the head). The node is never the tail, and values are unique.',
  approaches: [
    { name: 'Copy the next value and skip it', intuition: 'Overwrite the node with its successor value, then point the node past the successor. The successor is removed and the list looks as if the node were deleted.', time: 'O(1)', space: 'O(1)' },
  ],
};

const renderVisual = ({ run, step }) => <DeleteNodeScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function DeleteNodeInALinkedListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default DeleteNodeInALinkedListVisualizer;

