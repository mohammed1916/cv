import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1022Scene from './Problem1022Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the root with an empty path.' },
    { id: 'visit', label: 'Visit', description: 'Add the node as the next binary digit of the path.' },
    { id: 'branch', label: 'Branch', description: 'A node with children keeps walking down.' },
    { id: 'leaf', label: 'Leaf', description: 'A leaf finishes a path, so its number joins the total.' },
    { id: 'done', label: 'Result', description: 'Report the total of all path numbers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with tree: level-order values 0 or 1, null for a missing node (1 to 15 entries)',
  url: 'https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/',
  complexity: 'O(n) time for n nodes, and O(depth) stack space. The visualization caps the tree at 15 entries.',
  question: 'Each root-to-leaf path spells a binary number. Return the sum of all those numbers.',
  approaches: [
    { name: 'Depth-first with a running number', intuition: 'Carry the number built so far down the tree, shifting it left and adding each node value.', time: 'O(n)', space: 'O(depth)' },
  ],
  examples: [
    { label: 'Small balanced tree', input: '{"tree":[1,0,1]}' },
    { label: 'Single node', input: '{"tree":[1]}' },
    { label: 'Zero valued leaves', input: '{"tree":[0,0,1,null,0,1]}' },
    { label: 'Missing children', input: '{"tree":[1,1,null,0,null,null,1]}' },
    { label: 'Long run: 15 nodes', input: '{"tree":[1,0,1,0,1,0,1,1,0,1,1,0,0,1,0]}' },
  ],
}

export default function Problem1022Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1022Scene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each step down a branch moves the path number one binary place to the left and adds the new node's value.</p>
  </>} />
}
