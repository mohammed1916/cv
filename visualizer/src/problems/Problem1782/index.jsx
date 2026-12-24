import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'degree', label: 'Degrees', description: 'Count how many edges touch each node.' },
    { id: 'sort', label: 'Sort', description: 'Sort the degrees so pairs can be counted with two pointers.' },
    { id: 'query', label: 'Count pairs', description: 'Count pairs whose degree sum is above the query.' },
    { id: 'correct', label: 'Correct', description: 'Remove pairs whose shared edges were counted twice.' },
    { id: 'done', label: 'Complete', description: 'Report one answer per query.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, edges and queries (JSON)',
  url: 'https://leetcode.com/problems/count-pairs-of-nodes/',
  complexity: 'O(E log E + Q(n + E)) time in this version. The visualization caps n at 8.',
  question: "For each query, count node pairs whose combined number of incident edges exceeds the query value.",
  approaches: [
    { name: "Sorted degrees with two pointers", intuition: "Sort the degrees, count pairs with two pointers, and correct for edges shared by a pair.", time: "O(E log E + Q (n + E))", space: "O(n + E)" },
  ],
  examples: [
    { label: 'Two queries on six nodes', input: '{"n":6,"edges":[[1,2],[2,3],[4,5],[5,6],[1,6],[2,6]],"queries":[2,5,0]}' },
    { label: 'Parallel edges', input: '{"n":2,"edges":[[1,2],[1,2]],"queries":[1,2]}' },
  { label: 'Single edge', input: "{\"n\":2,\"edges\":[[1,2]],\"queries\":[0,1]}" },
  { label: 'Repeated query values', input: "{\"n\":3,\"edges\":[[1,2],[2,3]],\"queries\":[2,2,0]}" },
  { label: 'Largest graph and queries', input: "{\"n\":8,\"edges\":[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[1,8],[2,6],[3,7],[4,8],[1,5]],\"queries\":[0,20]}" },
  { label: 'Long run: 8 nodes, 12 edges', input: "{\"n\":8,\"edges\":[[3,6],[4,5],[8,4],[8,7],[2,5],[8,2],[7,5],[4,2],[6,8],[5,6],[4,6],[8,1]],\"queries\":[5,3,17,14,10,3]}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Sorted degrees" length={step.sorted.length} valueAt={i => step.sorted[i]}
      active={step.i ?? -1} roleAt={i => (i === step.i ? 'l' : i === step.j ? 'r' : '')} />
    <output aria-label="Query state">{step.query === null ? 'Preparing degrees.' : `Query ${step.query}: ${step.total} pairs so far.`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountPairsOfNodes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The number of edges touching both nodes of a pair is counted twice when adding degrees, so shared edges are subtracted.</p>
    <p>Only pairs joined by at least one edge need correction, and those are listed explicitly.</p>
  </>} />
}
