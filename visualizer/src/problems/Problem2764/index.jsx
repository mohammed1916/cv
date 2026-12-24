import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import PreorderStackView from './PreorderStackView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2764',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'List of [node, parent] pairs; the root pair has parent -1',
  url: 'https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/',
  complexity: 'O(n) time and O(n) space for n pairs. Each node is pushed once and popped at most once. The visualization caps the input at 12 pairs with node values from 1 to 99; the rules for distinct nodes and at most two children are checked as the pairs are read.',
  question: "Decide whether a list of (node, parent) pairs can be the preorder traversal of some binary tree.",
  approaches: [
    { name: "Stack of open nodes with child counts", intuition: "Keep the path from the root; each new node must attach to an open ancestor that still has fewer than two children.", time: "O(n)", space: "O(n)" },
    { name: "Rebuild the tree and compare", intuition: "Construct the tree from the parent links and verify its preorder equals the input sequence.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Balanced sample', input: '[[5,-1],[3,5],[1,3],[4,3],[8,5],[9,8]]' },
    { label: 'Split subtree', input: '[[7,-1],[2,7],[6,2],[9,7],[4,6],[1,2]]' },
    { label: 'Three children', input: '[[1,-1],[2,1],[3,1],[4,1]]' },
    { label: 'Chain down', input: '[[4,-1],[9,4],[2,9],[7,2],[5,7]]' },
    { label: 'Child before parent', input: '[[3,-1],[6,4],[4,3]]' },
    { label: 'Single root', input: '[[7,-1]]' },
    { label: 'Siblings with the same parent', input: '[[1,-1],[2,1],[3,1]]' },
    { label: 'Boundary: largest node 99 as root', input: '[[99,-1],[1,99]]' },
    { label: 'Long run: 12-node chain', input: '[[90,-1],[80,90],[70,80],[60,70],[50,60],[40,50],[30,40],[20,30],[10,20],[9,10],[8,9],[7,8]]' },
  ],
}

const renderVisual = ({ run, step }) => <PreorderStackView run={run} step={step} />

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

export default function IsArrayPreorderOfBinaryTree() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>The stack always holds the path from the root to the last pair read. A new node must hang from a node on that path, and every node passed over on the way is closed for good.</p>
        </>
      )}
    />
  )
}
