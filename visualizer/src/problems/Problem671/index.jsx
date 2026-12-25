import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Minimum', description: 'The root holds the smallest value in the tree.' },
    { id: 'visit', label: 'Equal to minimum', description: 'Nodes equal to the minimum are passed through.' },
    { id: 'candidate', label: 'Candidate', description: 'A value above the minimum is a candidate; its subtree is skipped.' },
    { id: 'done', label: 'Second minimum', description: 'The smallest candidate, or -1 when there is none.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Special binary tree (LeetCode level-order JSON array)',
  url: 'https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/',
  complexity: 'O(n) time in the worst case and O(h) recursion space; candidate pruning skips subtrees.',
  question: "Find the second smallest distinct value in a special binary tree where each node is the smaller of its children.",
  approaches: [
    { name: "Root-aware DFS", intuition: "Since the root is the minimum, the second minimum is the smallest value that differs from the root.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Two levels', input: '[3,3,7,3,3]' },
    { label: 'Flat', input: '[4,4,4]' },
    { label: 'Deep candidate', input: '[5,5,9,null,null,9,11]' },
    { label: 'Single node', input: '[1]' },
    { label: 'Equal values', input: '[2,2,2]' },
    { label: 'Largest 32-bit value', input: '[0,0,2147483647]' },
    { label: 'Full tree of fifteen nodes', input: '[15,15,63,15,271,282,63,15,56,508,271,498,282,549,63]' },
  ],
}

export default function SecondMinimumNode() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const roles = {}
    if (step.node !== null && step.node !== undefined) roles[step.node] = step.phase === 'candidate' ? 'candidate' : 'current'
    return <>
      <BinaryTreeLane title="Special tree" root={run.root} roles={roles} note={`minimum ${step.first} · second so far ${step.second === -1 ? 'none' : step.second}`} />
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why stop at a candidate:</strong> in this tree each parent is the minimum of its subtree, so nothing below a larger value can be smaller than it.</p>
  </>} />
}
