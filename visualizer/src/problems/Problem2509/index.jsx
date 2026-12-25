import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The tree is labelled level by level from 1.' },
    { id: 'query', label: 'Query', description: 'Start from the two labels of the new edge.' },
    { id: 'climb', label: 'Climb', description: 'Move the larger label up to its parent.' },
    { id: 'answer', label: 'Answer', description: 'The labels meet; the cycle is the path plus the new edge.' },
    { id: 'done', label: 'Complete', description: 'Report all cycle lengths.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (levels, 2 to 4) and queries [a, b] (JSON)',
  url: 'https://leetcode.com/problems/cycle-length-queries-in-a-tree/',
  complexity: 'O(log n) per query. The visualization caps the tree at 4 levels.',
  question: "Add an edge between two nodes of a complete binary tree and report the length of the cycle it forms, for each query.",
  approaches: [
    { name: "Climb to the common ancestor", intuition: "Walk both nodes up until they meet, and the cycle length is the path length plus one.", time: "O(log n) per query", space: "O(1)" },
  ],
  examples: [
    { label: 'Two queries in a height-3 tree', input: '{"n":3,"queries":[[7,5],[2,6]]}' },
    { label: 'Root to a far leaf', input: '{"n":4,"queries":[[1,15],[9,10],[11,12],[4,13]]}' },
    { label: 'Same node', input: '{"n":2,"queries":[[1,1]]}' },
    { label: 'Equal labels', input: '{"n":3,"queries":[[4,4],[2,2]]}' },
    { label: 'Largest tree, leaf pairs', input: '{"n":4,"queries":[[15,8],[1,15]]}' },
    { label: 'Long run: 8 queries', input: '{"n":4,"queries":[[1,12],[7,7],[13,5],[5,10],[7,14],[3,13],[13,10],[2,4]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const values = Array.from({ length: run.count }, (_, i) => i + 1)
    const tree = treeFromLevelOrder(values)
    const roles = {}
    for (const label of step.nodes) {
      const node = findByValue(tree, label)
      if (node) roles[node.id] = 'visited'
    }
    return <>
      <BinaryTreeLane title="Perfect binary tree (labels)" root={tree} roles={roles} />
      <output aria-label="Step">{`Current nodes: ${step.nodes.join(', ') || '—'}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CycleLengthQueries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Labels follow heap order, so the parent of v is floor(v / 2), and the larger label is always deeper or equal.</p>
    <p>Halving the larger label until both match finds the path length between them without building the tree.</p>
  </>} />
}

function findByValue(node, value) {
  if (!node) return null
  if (node.value === value) return node
  return findByValue(node.left, value) || findByValue(node.right, value)
}
