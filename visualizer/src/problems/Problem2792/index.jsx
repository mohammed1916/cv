import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GreatEnoughTreeView from './GreatEnoughTreeView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the count to zero.' },
    { id: 'enter', label: 'Enter', description: 'Visit a node before its children.' },
    { id: 'collect', label: 'Collect', description: 'Gather the values of the whole subtree.' },
    { id: 'tally', label: 'Tally', description: 'Count the values strictly smaller than the node.' },
    { id: 'qualify', label: 'Count', description: 'The tally reaches k, so the node counts.' },
    { id: 'reject', label: 'Skip', description: 'The tally is below k, so the node does not count.' },
    { id: 'done', label: 'Result', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with tree (level order, null for a gap) and k',
  url: 'https://leetcode.com/problems/count-nodes-that-are-great-enough/',
  complexity: 'O(n^2) time in the worst case, because each node rescans the values below it, and O(n) extra space for the value lists along the recursion. The visualization caps the tree at 15 nodes with values from -99 to 99 and k from 0 to 15; the official bounds are not restated here.',
  question: "Count the nodes in a binary tree whose subtree holds at least k values smaller than their own value.",
  approaches: [
    { name: "Collect subtree values recursively", intuition: "Gather each subtree's values and count how many are smaller than the node.", time: "O(n^2) worst case", space: "O(n)" },
    { name: "Merge sorted lists bottom-up", intuition: "Keep sorted subtree lists and use binary search to count smaller values at each node.", time: "O(n^2) worst case, often less", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed tree', input: '{"tree":[4,2,6,1,3,5,7],"k":2}' },
    { label: 'Sparse tree', input: '{"tree":[5,1,8,null,4,9,null],"k":1}' },
    { label: 'Equal values', input: '{"tree":[3,3,3,1],"k":1}' },
    { label: 'Single root, k 0', input: '{"tree":[1],"k":0}' },
    { label: 'Equal values', input: '{"tree":[5,5,5],"k":1}' },
    { label: 'Boundary: 15 entries with nulls', input: '{"tree":[-99,99,null,null,null,null,null,null,null,null,null,null,null,null,null],"k":15}' },
    { label: 'Long run: 15 entries with nulls', input: '{"tree":[7,-34,48,24,null,20,null,9,-48,-25,null,-36,-18,41,-40],"k":6}' },
  ],
}

const renderVisual = ({ run, step }) => <GreatEnoughTreeView run={run} step={step} />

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

export default function CountNodesThatAreGreatEnough() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
