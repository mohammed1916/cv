import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no perfect subtrees found.' },
    { id: 'measure', label: 'Measure', description: 'Measure each subtree from its leaves upward and test whether it is perfect.' },
    { id: 'done', label: 'Complete', description: 'Sort the perfect sizes and read position k.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Level-order binary tree with k (JSON object with tree and k)',
  url: 'https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/',
  complexity: 'O(n log n) time for the sort and O(n) space. The visualization caps the tree at 15 nodes.',
  question: "Find the k-th largest size among subtrees that are perfect binary trees.",
  approaches: [
    { name: "Post-order check and sort", intuition: "Compute the size of each subtree bottom-up, keep the sizes of perfect subtrees, and sort them.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Complete tree', input: '{"tree":[1,2,3,4,5,6,7],"k":2}' },
    { label: 'Chain', input: '{"tree":[1,null,2,null,3],"k":1}' },
    { label: 'Single node', input: '{"tree":[0],"k":1}' },
    { label: 'Equal values', input: '{"tree":[5,5,5],"k":2}' },
    { label: 'Largest complete tree', input: '{"tree":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],"k":3}' },
    { label: 'Long run: 15 entries, k = 15', input: '{"tree":[50,8,50,12,22,76,73,35,null,92,95,56,1,36,null],"k":15}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
  const roles = {}
  step.perfectIds.forEach(id => { roles[id] = 'match' })
  if (step.current !== null) roles[step.current] = 'active'
  return <>
    <BinaryTreeLane title="Binary tree (subtree sizes)" root={run.root} roles={roles} tags={step.tags} />
    <IndexedSequence label="Perfect subtree sizes found" length={step.sizes.length} valueAt={index => step.sizes[index]} active={-1} />
    <output aria-label="Perfect sizes">{`Perfect subtrees found: ${step.perfectIds.length}`}</output>
  </>
}

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function KthLargestPerfectSubtree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>A perfect subtree has every leaf at one depth and every other node with exactly two children. Measuring each subtree from the leaves up tests this in a single pass.</p>
    <p>The answer is the k-th largest size among the perfect subtrees, or -1 when there are fewer than k of them.</p>
  </>} />
}
