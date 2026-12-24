import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GapGraphView from './GapGraphView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3919',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with strictly increasing nums and queries ([start, end] pairs)',
  url: 'https://leetcode.com/problems/minimum-cost-to-move-between-indices/',
  complexity: 'O(q * n^2) time for q queries on n indices with a simple selection scan. The visualization caps nums at 12 values.',
  question: "For each query, find the cheapest way to travel between two indices when direct jumps cost by value gap and neighbour hops cost one.",
  approaches: [
    { name: "Cheapest-route selection scan", intuition: "Link each index to its nearest neighbour by value, then repeatedly settle the cheapest unsettled index and relax its edges.", time: "O(q x n^2) with a simple scan", space: "O(n)" },
  ],
  examples: [
    { label: 'Spread gaps', input: '{"nums":[2,3,7,10,20],"queries":[[0,4],[4,1]]}' },
    { label: 'Tight cluster', input: '{"nums":[1,2,4],"queries":[[2,0],[0,2]]}' },
    { label: 'Two values', input: '{"nums":[1,5],"queries":[[0,1]]}' },
    { label: 'Equal gaps break the tie', input: '{"nums":[1,3,5],"queries":[[1,0],[1,2]]}' },
    { label: 'Negatives and large values', input: '{"nums":[-50,-7,0,4,90,1000],"queries":[[0,5],[5,0]]}' },
    { label: 'Long run: 12 values', input: '{"nums":[-495,-462,-414,-401,31,139,183,186,291,314,444,445],"queries":[[0,11],[3,8],[11,0],[6,2],[9,9],[4,7]]}' },
  ],
}

const renderTrace = ({ run, step }) => <GapGraphView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function Problem3919Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} template={template} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
