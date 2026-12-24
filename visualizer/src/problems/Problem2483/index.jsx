import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Hour 0', description: 'Close at hour 0, so every Y customer is penalised.' },
    { id: 'hour', label: 'Move hour', description: 'Pass one customer and update the penalty.' },
    { id: 'done', label: 'Complete', description: 'Report the earliest hour with the minimum penalty.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with customers: 1 to 12 characters, each Y or N',
  url: 'https://leetcode.com/problems/minimum-penalty-for-a-shop/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 12 characters.',
  question: "Choose a closing hour so that the penalty for early closing and late customers is as small as possible.",
  approaches: [
    { name: "Running penalty", intuition: "Start from closing at hour 0 and update the penalty as each hour passes, keeping the lowest value.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: six customers', input: '{"customers":"YNNYYN"}' },
    { label: 'Own: five customers', input: '{"customers":"YYYNY"}' },
    { label: 'Single customer', input: '{"customers":"Y"}' },
    { label: 'Tie between two closing hours', input: '{"customers":"YN"}' },
    { label: 'All customers come', input: '{"customers":"YYYYYYYYYYYY"}' },
    { label: 'Long run: 12 hours', input: '{"customers":"YYNNNNNNNNYN"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="customers" length={run.input.customers.length} valueAt={index => run.input.customers[index]} active={step.index}
    roleAt={index => index < step.hour ? 'open' : 'closed'} />
  <output aria-label="Penalty">{`Closing hour ${step.hour}: penalty ${step.penalty}`}</output>
  <output aria-label="Best hour">{`Best so far: hour ${step.bestHour} with penalty ${step.best}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumPenaltyForShop() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A shop that closes at hour j is penalised for each Y after the closing and each N before it.</p>
    <p>Moving the closing hour past one customer changes the penalty by exactly one, so the whole sweep takes one pass.</p>
  </>} />
}
