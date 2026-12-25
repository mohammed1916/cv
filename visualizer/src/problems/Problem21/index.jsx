import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/merge-two-sorted-lists.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MergeTwoSortedListsScene from './MergeTwoSortedListsScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '21',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two sorted lists, as "[list1]; [list2]"',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${JSON.stringify(example.list1)}; ${JSON.stringify(example.list2)}`,
  })),
  complexity: 'Time is O(m + n) for lists of m and n nodes: each node is visited once. Extra space is O(1), because the existing nodes are relinked rather than copied.',
  question: 'Given the heads of two sorted linked lists, splice them into one sorted list made from their nodes, and return its head.',
  approaches: [
    { name: 'Splice by comparing heads', intuition: 'Attach the smaller head to a tail pointer, advance that list, and attach whatever remains of the other list when one list runs out.', time: 'O(m + n)', space: 'O(1)' },
    { name: 'Collect and sort', intuition: 'Copy all values into an array, sort, and rebuild a list. Simple, but it ignores the sorted input and uses extra space.', time: 'O((m + n) log(m + n))', space: 'O(m + n)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MergeTwoSortedListsScene run={run} step={step} />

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

export default function MergeTwoSortedListsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
