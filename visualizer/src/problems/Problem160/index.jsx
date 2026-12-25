import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/intersection-two-linked-lists.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import IntersectionScene from './IntersectionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '160',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with a, b and tail (lists of values 0 to 99)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ a: example.listA, b: example.listB, tail: example.shared }),
  })),
  complexity: 'Time is O(m + n): each pointer walks at most both lists once. Space is O(1): two pointers and two counters.',
  question: 'Two singly linked lists may join at one node and share everything after it. Return the first shared node by identity, or null if the lists do not share one.',
  approaches: [
    { name: 'Two pointers that switch lists', intuition: 'Walk both lists, and when a pointer reaches the end, continue from the other list head. Both pointers then travel the same total distance, so they meet at the shared node, or at null if there is none.', time: 'O(m + n)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <IntersectionScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function IntersectionVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Each pointer walks through both lists and switches to the other head at the end. Both then cover the same total distance, so they meet at the shared node or both reach the end."}</p></>} />
}
