import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import HouseRingView from './HouseRingView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at house 0 with the queries it already satisfies.' },
    { id: 'pop', label: 'Settle', description: 'Take the cheapest unsettled state.' },
    { id: 'relax', label: 'Move', description: 'Walk one house and record a cheaper time.' },
    { id: 'done', label: 'Result', description: 'All query houses are visited.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with forward, backward (costs per house) and queries (houses in order)',
  url: 'https://leetcode.com/problems/minimum-time-to-visit-all-houses/',
  complexity: 'O(n * q * (n * q)) time with this simple selection loop, and O(n * q) space for the states. The visualization caps n at 8 houses and queries at 6; a heap would reduce the selection cost.',
  question: "Visit every house in a row, choosing an order that minimizes total travel time.",
  approaches: [
    { name: "Greedy selection", intuition: "Repeatedly pick the cheapest next house from the current position.", time: "O((n q)^2)", space: "O(n q)" },
  ],
  examples: [
    { label: 'Short ring', input: '{"forward":[2,3,1,4],"backward":[1,5,2,2],"queries":[2,0,3]}' },
    { label: 'Lap', input: '{"forward":[4,4,4,4],"backward":[3,3,3,3],"queries":[0,0]}' },
    { label: 'Two houses', input: '{"forward":[4,5],"backward":[2,6],"queries":[1]}' },
    { label: 'Equal costs', input: '{"forward":[2,2,2],"backward":[2,2,2],"queries":[0,1,2]}' },
    { label: 'Largest costs', input: '{"forward":[9,9,9,9,9,9,9,9],"backward":[1,1,1,1,1,1,1,1],"queries":[7,0]}' },
    { label: 'Long run: 8 houses, 6 queries', input: '{"forward":[4,6,6,7,7,2,2,3],"backward":[4,3,3,4,1,7,3,8],"queries":[3,2,6,1,3,0]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <HouseRingView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumTimeToVisitAllHouses() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisualStep}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Each state pairs a house with how many queries have been reached in order, so the walk never needs to remember more than that.</p>
    </>} />
}
