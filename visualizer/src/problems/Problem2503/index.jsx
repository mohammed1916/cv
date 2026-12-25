import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { buildTrace, parseInput, code, python } from './algorithm'
import RegionView from './RegionView'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Seed the region with the top-left cell.' },
    { id: 'query', label: 'Query', description: 'Take the next query value in increasing order.' },
    { id: 'expand', label: 'Expand', description: 'Collect the smallest frontier cell below the query and add its unseen neighbours.' },
    { id: 'answer', label: 'Answer', description: 'Record the points collected so far for this query.' },
    { id: 'done', label: 'Complete', description: 'Answers are reported in the original query order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"grid": [[...], ...], "queries": [...]} with values 0 to 9',
  url: 'https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/',
  complexity: 'O(mn log(mn) + q log q) time, since each cell enters the heap once and queries are sorted. The visualization caps the grid at 4 by 4.',
  question: "For each query value, count the cells reachable from the top-left through cells below that value.",
  approaches: [
    { name: "Min heap expansion", intuition: "Process queries in increasing order and grow the reachable region with a min heap of cell values.", time: "O(mn log(mn) + q log q)", space: "O(mn)" },
  ],
  examples: [
    { label: 'Three queries', input: '{"grid":[[2,4,6],[3,8,1],[5,2,9]],"queries":[4,7,3]}' },
    { label: 'Blocked start', input: '{"grid":[[5,2,1],[1,1,2]],"queries":[3]}' },
    { label: 'Smallest grid', input: '{"grid":[[1,1],[1,1]],"queries":[1]}' },
    { label: 'Repeated query', input: '{"grid":[[2,2],[2,2]],"queries":[2,2]}' },
    { label: 'Largest grid and values', input: '{"grid":[[9,9,9,9],[9,0,0,9],[9,0,0,9],[9,9,9,9]],"queries":[9,10]}' },
    { label: 'Long run: 4 by 4 grid', input: '{"grid":[[8,3,7,9],[1,3,5,8],[6,7,2,0],[2,7,5,4]],"queries":[1,5,2,2]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <RegionView grid={run.input.grid} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GridQueries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>For a query q, the cells that can be collected form the region reachable from the top-left cell through cells below q.</p>
    <p>Queries are processed in increasing order, so the region only grows, and a min heap of frontier cells yields each cell as soon as its value is below the current query.</p>
  </>} />
}
