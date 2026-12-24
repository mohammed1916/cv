import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'find', label: 'Deficit', description: 'Find the person who is short.' },
    { id: 'take', label: 'Take units', description: 'Take units from the nearest people with a surplus.' },
    { id: 'done', label: 'Complete', description: 'Report the total moves, or -1 if impossible.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Balances (JSON object with balance)',
  url: 'https://leetcode.com/problems/minimum-moves-to-balance-circular-array/',
  complexity: 'O(n log n) time for sorting people by distance. The visualization caps n at 12.',
  question: "Balance a circular array by moving people between positions, paying one move per unit of distance.",
  approaches: [
    { name: "Nearest surplus first", intuition: "Fill the single deficit from the nearest surplus around the circle, sorted by distance.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"balance":[5,1,-4]}' },
    { label: 'Example 2', input: '{"balance":[1,2,-5,2]}' },
    { label: 'Impossible', input: '{"balance":[-3,2]}' },
    { label: "Single zero", input: "{\"balance\":[0]}" },
    { label: "Equal values", input: "{\"balance\":[3,3,3]}" },
    { label: "Largest values with one negative", input: "{\"balance\":[9,9,9,9,9,9,-9,9,9,9,9,9]}" },
    { label: "Long run: 12 balances", input: "{\"balance\":[1,3,4,1,2,5,7,8,-9,5,1,8]}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const balance = run.input.balance
    const roleAt = i => (i === step.person ? 'current' : '')
    return <IndexedSequence label="Balance" length={balance.length} valueAt={i => balance[i]} active={step.person >= 0 ? step.person : -1} roleAt={roleAt} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumMovesToBalanceCircularArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each unit moves one step per move, so the cost of a unit is its distance around the circle to the short person.</p>
  </>} />
}
