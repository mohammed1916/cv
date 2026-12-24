import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/palindrome-linked-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromeListScene from './PalindromeListScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '234',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Node values (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): one pass to find the middle, one pass to reverse the second half, and one pass to compare. Space is O(1) because the reversal is done in place on the list.',
  question: 'Given a singly linked list of digits, decide whether its values read the same forwards and backwards.',
  approaches: [
    { name: 'Copy into an array', intuition: 'Store every value, then compare the array with its reverse. Simple, but uses O(n) extra space.', time: 'O(n)', space: 'O(n)' },
    { name: 'Reverse the second half', intuition: 'Use slow and fast pointers to find the middle, reverse the second half in place, then compare the two halves node by node.', time: 'O(n)', space: 'O(1)' },
  ],
};

const renderVisual = ({ run, step }) => <PalindromeListScene run={run} step={step} />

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

function PalindromeLinkedListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default PalindromeLinkedListVisualizer;

