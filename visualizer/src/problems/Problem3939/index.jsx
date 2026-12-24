import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3939,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the last node index.' },
    { id: 'node', label: 'Node', description: 'Combine this node with its children, tracking remainders mod k.' },
    { id: 'done', label: 'Return', description: 'Remove the empty set from the root totals.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"parent": [...], "nums": [...], "k": k}',
  url: 'https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/',
  complexity: 'O(n * k^2) time with the remainder tables, and O(n * k) space. The visualization caps n at 8.',
  question: "Count subsets of tree nodes with no chosen node adjacent to another, grouped by their sum modulo k.",
  approaches: [
    { name: "Bottom-up remainder tables", intuition: "For each node keep counts by sum modulo k with and without the node chosen, merging children bottom-up.", time: "O(n x k^2)", space: "O(n x k)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"parent":[-1,0,1],"nums":[1,2,3],"k":3}' },
    { label: 'Example 2', input: '{"parent":[-1,0,0,0],"nums":[2,1,2,1],"k":3}' },
    { label: 'Single node', input: '{"parent":[-1],"nums":[4],"k":1}' },
    { label: 'Equal values in a star', input: '{"parent":[-1,0,0],"nums":[3,3,3],"k":2}' },
    { label: 'Largest values, k equals 9', input: '{"parent":[-1,0,1,2,3,4,5,6],"nums":[9,9,9,9,9,9,9,9],"k":9}' },
    { label: 'Long run: 8 nodes', input: '{"parent":[-1,0,0,2,3,2,1,4],"nums":[3,5,8,2,3,2,3,1],"k":1}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Node values" length={run.input.nums.length} valueAt={j => run.input.nums[j]} active={step.node ?? -1} />
    <output aria-label="Remainder counts">{`Remainder counts (without node) for the current node: [${step.sums.join(', ')}]`}</output>
    <output aria-label="Step message">{step.message}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function NonAdjacentSubsetsTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>A node and its parent cannot both be chosen, so each node keeps two tables: one for when it is chosen and one for when it is not.</p>
    <p>Children are always later in the index order than their parents, so a single pass from the last index to the root sees every child first.</p>
  </>} />
}
