import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/reverse-kgroup.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseKGroupScene from './ReverseKGroupScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '25',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with "list" (values) and "k"',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ list: example.list, k: example.k }) })),
  complexity: 'Time is O(n): every node is walked a constant number of times while its group is found and reversed. Space is O(1) beyond the dummy node and pointers.',
  question: 'Given a linked list and a group size k, reverse the nodes in each complete group of k by relinking. A final group with fewer than k nodes stays as it is, and the new head is returned.',
  approaches: [
    { name: 'Group-by-group relinking', intuition: 'Find the k-th node ahead of groupPrev. If it exists, reverse the group between them, splice it in, and move groupPrev to the old group head, which is now its tail.', time: 'O(n)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ReverseKGroupScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ReverseKGroupVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
