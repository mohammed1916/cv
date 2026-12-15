import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import TreePathView from './TreePathView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2277',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with n, edges and queries (e.g. {"n":5,"edges":[[0,1],[1,2],[2,3],[1,4]],"queries":[[0,3,4]]})',
  url: 'https://leetcode.com/problems/closest-node-to-path-in-tree/',
  complexity: 'O(n * q) time for q queries on an n-node tree, using a BFS per query. The visualization caps the tree at 10 nodes and 4 queries; the draft does not verify the official limits.',
  question: "For each query, find the tree node closest to the path between two given nodes, ties broken by smallest index.",
  approaches: [
    { name: "BFS from the query path", intuition: "Mark the path between the two query nodes, then run a BFS outward to find the nearest path node for each candidate.", time: "O(n * q)", space: "O(n)" },
  ],
  examples: [
    { label: 'Side branch', input: '{"n":5,"edges":[[0,1],[1,2],[2,3],[1,4]],"queries":[[0,3,4]]}' },
    { label: 'Node on path', input: '{"n":5,"edges":[[0,1],[1,2],[2,3],[1,4]],"queries":[[0,3,2]]}' },
    { label: 'Reversed query', input: '{"n":5,"edges":[[0,1],[1,2],[2,3],[1,4]],"queries":[[3,4,0]]}' },
    { label: 'Two nodes', input: '{"n":2,"edges":[[0,1]],"queries":[[0,1,0]]}' },
    { label: 'Endpoint on path', input: '{"n":3,"edges":[[0,1],[1,2]],"queries":[[0,2,0]]}' },
    { label: 'Largest path, four queries', input: '{"n":10,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]],"queries":[[0,9,5],[9,0,3],[2,7,4],[4,6,1]]}' },
    { label: 'Long run: 10 nodes', input: '{"n":10,"edges":[[0,1],[0,2],[1,3],[3,4],[4,5],[0,6],[5,7],[5,8],[7,9]],"queries":[[9,6,0],[0,6,3],[4,0,4],[5,4,6]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <TreePathView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2277Visualizer() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
