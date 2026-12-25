import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/insertion-sort-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InsertionSortListScene from './InsertionSortListScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '147',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'List values (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.head) })),
  complexity: 'Time is O(n^2) in the worst case, because each node may walk the sorted prefix. Space is O(1) beyond the list itself, since nodes are relinked in place.',
  question: 'Sort a singly linked list with insertion sort, relinking the existing nodes and returning the new head.',
  approaches: [
    { name: 'Insertion with a dummy head', intuition: 'Keep a sorted prefix. Take the next node, find the last sorted node that is not larger than it by walking from a dummy head, and splice it in.', time: 'O(n^2)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <InsertionSortListScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function InsertionSortListVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

