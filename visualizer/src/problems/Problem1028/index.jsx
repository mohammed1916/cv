import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { treeFromLevelOrder } from '../../components/shared/treeLayout'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty stack.' },
    { id: 'read', label: 'Read value', description: 'Read the next value and its depth.' },
    { id: 'pop', label: 'Pop', description: 'Drop ancestors that are too deep for this value.' },
    { id: 'attach', label: 'Attach', description: 'Hang the value under its parent.' },
    { id: 'done', label: 'Complete', description: 'Report the rebuilt tree.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a dashed preorder traversal string (JSON)',
  url: 'https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/',
  complexity: 'O(n) time and O(h) space for the stack. The visualization caps input at 15 values.',
  question: "Rebuild a binary tree from a preorder string where each value is preceded by dashes giving its depth.",
  intuition: "We read each value with its depth and repeat until the string is used up. A stack of ancestors gives the parent: pop anything too deep, then attach the value under the entry one level above it.",
  approaches: [
    { name: "Stack by depth", intuition: "Parse each value with its depth; the stack holds the current path, and the depth decides the parent by popping deeper entries.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Seven values', input: '{"traversal":"1-2--3--4-5--6--7"}' },
    { label: 'Left-heavy', input: '{"traversal":"1-401--349---90--88"}' },
    { label: 'Single value', input: '{"traversal":"1"}' },
    { label: 'Chain: each level adds one dash', input: '{"traversal":"1-2--3---4"}' },
    { label: 'Fifteen values in a chain', input: '{"traversal":"1-2--3---4----5-----6------7-------8--------9---------10----------11-----------12------------13-------------14--------------15"}' },
    { label: 'Long run: 15 values', input: '{"traversal":"1-4--23-21--25---70---67--91---78---33----23----33-----62-----10------11"}' },
  ],
}

export default function RecoverPreorder() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const roles = step.current === null ? {} : { [step.current]: 'active' }
    return <>
      <BinaryTreeLane title="Rebuilt tree" root={treeFromLevelOrder(step.shape)} roles={roles} />
      <output aria-label="Current value">{step.message}</output>
    </>
  }} renderReasoning={() => <>
    <p>The dashes before a value give its depth, which is how many ancestors it has.</p>
    <p>Keeping the current ancestor chain on a stack means the parent of any value is the stack entry one level above it.</p>
  </>} />
}
