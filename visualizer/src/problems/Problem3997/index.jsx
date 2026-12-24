import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import TreeMaxView from './TreeMaxView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3997',
  phases: [
    { id: 'start', label: 'Setup', description: 'Prepare the subtree maxima and the count.' },
    { id: 'node', label: 'Node', description: 'Combine a node with its children and test it.' },
    { id: 'done', label: 'Result', description: 'Report the dominant node count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Level-order array of a complete tree (e.g. [4,6,2,3,1,5,7])',
  url: 'https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/',
  complexity: 'O(n) time and O(n) space for n nodes. The visualization caps the tree at 15 nodes.',
  question: "Count the nodes whose value equals the largest value in their subtree.",
  approaches: [
    { name: "Bottom-up subtree maximum", intuition: "Compute each subtree's maximum from the leaves upward and test each node.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed tree', input: '[4,6,2,3,1,5,7]' },
    { label: 'Equal values', input: '[9,9,9]' },
    { label: "Single node", input: '[5]' },
    { label: "Equal values", input: '[2,2,2,2,2,2,2]' },
    { label: "Alternating extremes", input: '[20,1,20,1,20,1,20,1,20,1,20,1,20,1,20]' },
    { label: "Long run: 15 nodes", input: '[16,17,12,13,5,5,4,11,17,5,7,19,3,7,13]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <TreeMaxView run={run} step={step} />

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

export default function CountDominantNodes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Children are processed before parents because the heap indexing puts every child after its parent.</p>
    </>} />
}
