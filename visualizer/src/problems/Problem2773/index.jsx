import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import SpecialTreeHeightView from './SpecialTreeHeightView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2773',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Nested object {"v", "l", "r"}; leaves have no l or r',
  url: 'https://leetcode.com/problems/height-of-special-binary-tree/',
  complexity: 'O(n) time and O(h) stack space for n nodes and height h; the leaf chain is never traversed, so it adds no work. The visualization caps the tree at 12 nodes with values from 1 to 99. Height is counted in nodes, so a single node has height 1.',
  question: "Find the height of a special binary tree whose leaves are linked to each other, counting nodes on the longest root-to-leaf path.",
  approaches: [
    { name: "Depth-first traversal skipping leaf links", intuition: "Walk the real child pointers only, tracking depth, and never follow the leaf chain.", time: "O(n)", space: "O(h)" },
    { name: "Recursive height", intuition: "Height of a node is one plus the larger child height, computed recursively.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Lopsided oak', input: '{"v":8,"l":{"v":3,"l":{"v":1},"r":{"v":6,"l":{"v":4}}},"r":{"v":9}}' },
    { label: 'Single node', input: '{"v":5}' },
    { label: 'Right-leaning chain', input: '{"v":2,"r":{"v":7,"r":{"v":1,"r":{"v":4}}}}' },
    { label: 'Perfect small tree', input: '{"v":10,"l":{"v":5},"r":{"v":15,"l":{"v":12},"r":{"v":20}}}' },
    { label: 'Boundary: 12 nodes, deep and wide', input: '{"v":50,"l":{"v":25,"l":{"v":12,"l":{"v":6},"r":{"v":18}},"r":{"v":37,"l":{"v":30},"r":{"v":44}}},"r":{"v":75,"l":{"v":60,"r":{"v":66}},"r":{"v":88}}}' },
    { label: 'Largest value 99 as root', input: '{"v":99,"l":{"v":1},"r":{"v":98}}' },
    { label: 'Smallest value 1 as a single node', input: '{"v":1}' },
  ],
}

const renderVisual = ({ run, step }) => <SpecialTreeHeightView run={run} step={step} />

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function HeightOfSpecialBinaryTree() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>The leaf chain looks like extra edges, but following it would revisit leaves and never end. Only real child pointers count toward depth.</p>
        </>
      )}
    />
  )
}
