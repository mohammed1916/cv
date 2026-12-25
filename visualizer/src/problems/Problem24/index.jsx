import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--24.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SwapNodesInPairsScene from './SwapNodesInPairsScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '24',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Node values (JSON array, 0–100)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.values) })),
  complexity: 'Time is O(n): one pass over the chain, with each pair relinked by changing three next pointers. Space is O(1) beyond the dummy node and pointers.',
  question: 'Given a linked list, swap every two adjacent nodes by changing next links only, so node values stay in their own nodes, and return the new head.',
  approaches: [
    { name: 'Dummy head with pair relinking', intuition: 'Keep prev just before each pair. Relink the pair with three next-pointer changes, then move prev onto the swapped first node.', time: 'O(n)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SwapNodesInPairsScene run={run} step={step} />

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

export default function SwapNodesInPairsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
