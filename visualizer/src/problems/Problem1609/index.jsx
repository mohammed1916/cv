import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Begin with the root at depth zero.' },
    { id: 'level', label: 'Check level', description: 'Test parity and ordering for this depth.' },
    { id: 'done', label: 'Verdict', description: 'Return true only when every level passes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree values (JSON level-order array, null for a missing child)',
  url: 'https://leetcode.com/problems/even-odd-tree/',
  complexity: 'O(n) time and O(w) space for the widest level. The visualization caps the tree at 15 entries.',
  question: "Decide whether a binary tree is an even-odd tree, with alternating parity and ordering by level.",
  approaches: [
    { name: "Level-by-level check", intuition: "Walk the levels in order and check the parity and ordering of each level.", time: "O(n)", space: "O(w)" },
  ],
  examples: [
    { label: 'Mixed depths', input: '[5,3,8,1,4,null,9,null,null,6,2]' },
    { label: 'Root even', input: '[2]' },
    { label: 'Not increasing', input: '[1,4,10]' },
    { label: "Single even root", input: "[2]" },
    { label: "Equal siblings on one level", input: "[1,2,2]" },
    { label: "Thirteen nodes, mixed levels", input: "[1,10,4,3,null,7,9,12,8,6,null,null,2]" },
    { label: "Long run: fifteen nodes", input: "[580,205,950,631,null,129,622,766,775,null,273,617,847,447,null]" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    for (const id of step.ids) roles[id] = step.ok ? 'active' : 'pruned'
    return <>
      <BinaryTreeLane title="Tree (depth parity rule)" root={run.root} roles={roles} />
      <output aria-label="Level state">{`Depth ${step.depth}: ${step.values.join(', ') || '(none)'}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EvenOddTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Depth 0 is even, so the root must be odd. Each level alternates parity: even depths odd values, odd depths even values.</p>
    <p>Values must strictly increase left to right on even depths and strictly decrease on odd depths.</p>
  </>} />
}
