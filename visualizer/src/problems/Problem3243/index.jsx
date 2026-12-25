import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Chain', description: 'Begin with the chain of roads from each city to the next.' },
    { id: 'add', label: 'Add road', description: 'Add one one-way road from the query.' },
    { id: 'search', label: 'Search', description: 'Breadth-first search from city 0 in order of distance.' },
    { id: 'answer', label: 'Record', description: 'Record the distance to the last city.' },
    { id: 'done', label: 'Complete', description: 'Report every recorded distance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and queries of [u, v] (JSON)',
  url: 'https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/',
  complexity: 'O(q * (n + q)) time and O(n + q) space. The visualization caps n at 12 and queries at 8.',
  question: "After each road is added, find the shortest path distance from city 0 to the last city when roads only point forward.",
  approaches: [
    { name: "Breadth-first search per query", intuition: "Each query runs a breadth-first search over all roads added so far.", time: "O(q * (n + q))", space: "O(n + q)" },
  ],
  examples: [
    { label: 'Six cities, three queries', input: '{"n":7,"queries":[[0,4],[2,6],[1,5]]}' },
    { label: 'Two roads', input: '{"n":4,"queries":[[0,3],[1,3]]}' },
    { label: 'Smallest graph', input: '{"n":3,"queries":[[0,2]]}' },
    { label: 'Full range', input: '{"n":12,"queries":[[0,11]]}' },
    { label: 'Two far queries', input: '{"n":4,"queries":[[0,2],[1,3]]}' },
    { label: 'Long run: 8 queries on 12 cities', input: '{"n":12,"queries":[[2,9],[1,3],[6,9],[1,6],[0,8],[1,11],[2,8],[0,11]]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Distance from city 0 (-1 is unreached)" length={run.input.n} active={step.active}
      valueAt={index => (step.dist ? step.dist[index] : '')}
      roleAt={index => (step.road && (index === step.road[0] || index === step.road[1]) ? 'road' : '')} />
    <output aria-label="Answers so far">{`Road ${step.query >= 0 ? step.query + 1 : 0} added. Answers: [${step.answers.join(', ')}]`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function RoadDistances() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Roads only point forward, so after each addition the shortest path from city 0 to the last city is found by breadth-first search.</p>
    <p>Each query is processed in order, and each answer uses every road added so far.</p>
  </>} />
}
