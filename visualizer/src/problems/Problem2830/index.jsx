import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The empty set of houses earns nothing.' },
    { id: 'house', label: 'Skip house', description: 'Carry the best total forward past this house.' },
    { id: 'offer', label: 'Offer', description: 'Try an offer that ends at this house.' },
    { id: 'done', label: 'Complete', description: 'Report the best total for all houses.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n (houses) and offers ([start, end, gold] triples)',
  url: 'https://leetcode.com/problems/maximize-the-profit-as-the-salesman/',
  complexity: 'O(n + m) time after grouping offers by end house, and O(n) space. The visualization caps input at 12 houses and 8 offers.',
  question: "Choose non-overlapping house ranges from offers to maximize the gold earned, where each offer pays for a house range.",
  approaches: [
    { name: "Dynamic programming by end house", intuition: "For each house, the best value is either skipping it or taking an offer that ends there and adds to the best value before its start.", time: "O(n + m)", space: "O(n)" },
    { name: "Recursive choice per offer", intuition: "Take or skip each offer with memoization on the next free house.", time: "O(n m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four offers, seven houses', input: '{"n":7,"offers":[[0,1,4],[2,2,5],[1,5,3],[6,6,9]]}' },
    { label: 'Big offer', input: '{"n":5,"offers":[[0,0,1],[0,2,10],[1,3,2]]}' },
    { label: "Single house, no offers", input: "{\"n\":1,\"offers\":[]}" },
    { label: "Single house with offer", input: "{\"n\":1,\"offers\":[[0,0,3]]}" },
    { label: "Equal gold offers", input: "{\"n\":3,\"offers\":[[0,1,4],[1,2,4],[0,2,4]]}" },
    { label: "Long run: 12 houses, 8 seeded offers", input: "{\"n\":12,\"offers\":[[11,11,8],[6,7,7],[1,11,10],[8,9,9],[11,11,6],[6,9,5],[1,7,10],[0,5,3]]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <DPTable title="best[h]: gold from the first h houses" values={[step.best]} rowLabels={['best']}
      activeCell={step.house === -1 ? null : { row: 0, column: step.house + 1 }} />
    <output aria-label="Status">{step.message}</output>
    {step.offer && <p aria-label="Offer">{`Offer houses ${step.offer[0]} to ${step.offer[1]} for ${step.offer[2]} gold (n = ${run.input.n})`}</p>}
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function SalesmanProfit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Each house is either skipped or is the last house of one offer. The best total up to a house is the better of skipping it and taking an offer that ends there, plus the best total before that offer starts.</p>
  </>} />
}
