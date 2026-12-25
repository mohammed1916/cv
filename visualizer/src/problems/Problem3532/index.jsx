import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Node 0 begins the first piece.' },
    { id: 'link', label: 'Link', description: 'Join a node to its left neighbour when the gap is small enough.' },
    { id: 'query', label: 'Query', description: 'Two nodes are connected when they share a piece.' },
    { id: 'done', label: 'Complete', description: 'Report every query answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'n, sorted nums, max_diff and queries as JSON, e.g. {"n": 2, "nums": [1,3], "max_diff": 1, "queries": [[0,0],[0,1]]}',
  url: 'https://leetcode.com/problems/path-existence-queries-in-a-graph-i/',
  complexity: 'O(n + q) time after the sort, since pieces are runs of consecutive sorted values.',
  question: "Answer queries about whether two nodes in a graph are connected through edges below a weight limit.",
  approaches: [
    { name: "Union-find over sorted values", intuition: "Sort the values and merge the groups that are close enough.", time: "O(n + q)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n": 2, "nums": [1,3], "max_diff": 1, "queries": [[0,0],[0,1]]}' },
    { label: 'Example 2', input: '{"n": 4, "nums": [2,5,6,8], "max_diff": 2, "queries": [[0,1],[0,2],[1,3],[2,3]]}' },
    { label: 'One node', input: '{"n":1,"nums":[4],"max_diff":0,"queries":[[0,0]]}' },
    { label: 'Equal values', input: '{"n":4,"nums":[7,7,7,7],"max_diff":0,"queries":[[0,3],[1,2]]}' },
    { label: 'Widest values', input: '{"n":3,"nums":[0,50,100],"max_diff":100,"queries":[[0,2],[2,0]]}' },
    { label: 'Long run: 12 nodes, 10 queries', input: '{"n":12,"nums":[8,11,14,21,41,45,51,67,71,92,97,99],"max_diff":15,"queries":[[8,3],[10,11],[8,10],[0,6],[1,4],[5,6],[8,4],[1,6],[2,2],[6,8]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <>
      <IndexedSequence label="Piece label per node" length={run.input.n} valueAt={i => step.comp[i]}
        active={step.query ? step.query[1] : -1} roleAt={i => (step.query && step.query.includes(i) ? 'in-query' : '')} />
      <output aria-label="Current step">{step.message}</output>
      <p>{`Node values: ${run.input.nums.join(', ')} (max difference ${run.input.max_diff})`}</p>
    </>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PathExistenceQueries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>Values are sorted, so two nodes connect through a chain of neighbours with gaps no larger than max_diff, and a gap that is too large splits the pieces.</p>
      <p>Each piece is a run of consecutive nodes, so a query is answered by comparing piece labels in constant time.</p>
    </>
  )} />
}
