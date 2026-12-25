import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Root the tree at node 1 and record depths.' },
    { id: 'query', label: 'Query', description: 'Climb the deeper node until the two endpoints meet, then count the edges.' },
    { id: 'done', label: 'Complete', description: 'All queries are answered.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, edges and queries (JSON)',
  url: 'https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/',
  complexity: 'O(q * n) time with this climbing method. The visualization caps n at 10 and queries at 6.',
  question: "Answer queries about the number of ways to assign weights to edges on a path in a tree.",
  approaches: [
    { name: "Climb the tree", intuition: "Climb from each query's endpoints to the root and count the path edges.", time: "O(q n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":2,"edges":[[1,2]],"queries":[[1,1],[1,2]]}' },
    { label: 'Example 2', input: '{"n":5,"edges":[[1,2],[1,3],[3,4],[3,5]],"queries":[[1,4],[3,4],[2,5]]}' },
    { label: 'Two nodes', input: '{"n":2,"edges":[[1,2]],"queries":[[1,2]]}' },
    { label: 'Equal branches', input: '{"n":3,"edges":[[1,2],[1,3]],"queries":[[2,3],[1,1]]}' },
    { label: 'Path of largest size', input: '{"n":10,"edges":[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10]],"queries":[[1,10],[10,1]]}' },
    { label: 'Long run: 10 nodes, 6 queries', input: '{"n":10,"edges":[[1,2],[1,3],[3,4],[1,5],[2,6],[3,7],[3,8],[8,9],[4,10]],"queries":[[8,4],[6,10],[5,6],[5,9],[10,10],[6,10]]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Query answers" length={run.result.length} valueAt={i => (step.phase === 'done' || i < run.result.length && step.query && i === run.input.queries.findIndex(q => q === step.query) ? run.result[i] : '?')}
    active={step.query ? run.input.queries.findIndex(q => q === step.query) : -1} />
  <output aria-label="Current query">{step.query ? `Query ${step.query[0]} to ${step.query[1]}: ${step.answer} ways` : 'Choose a query'}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function EdgeWeightWays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only the weights on the path matter, and a path with L edges has 2 to the power L minus 1 assignments with an odd total.</p>
  </>} />
}
