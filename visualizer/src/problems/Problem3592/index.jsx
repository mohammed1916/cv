import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'With no coins, only amount 0 has a way.' },
    { id: 'match', label: 'Match', description: 'The coins so far already explain this amount.' },
    { id: 'coin', label: 'Coin', description: 'One more way is missing, so this amount is a denomination.' },
    { id: 'done', label: 'Complete', description: 'Report the denominations found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with numWays (JSON)',
  url: 'https://leetcode.com/problems/inverse-coin-change/',
  complexity: 'O(n^2) time. The visualization caps the array at 10 entries.',
  question: "Given the number of ways to make each amount with a set of coins, recover a coin set that produces those counts.",
  approaches: [
    { name: "Peel off coins in order", intuition: "Process amounts from small to large; each mismatch against the target count reveals one coin denomination.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 2', input: '{"numWays":[1,2,2,3,4]}' },
    { label: 'Example 3', input: '{"numWays":[1,2,3,4,15]}' },
    { label: 'Single zero count', input: '{"numWays":[0]}' },
    { label: 'Equal counts', input: '{"numWays":[3,3,3,3]}' },
    { label: 'Largest counts', input: '{"numWays":[50,50,50,50,50,50,50,50,50,50]}' },
    { label: 'Long run: 10 counts', input: '{"numWays":[22,32,50,43,19,34,20,46,18,48]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="numWays" length={run.input.numWays.length} valueAt={i => run.input.numWays[i]} active={step.amount ? step.amount - 1 : -1} />
  <output aria-label="Coins">{`Coins found: ${step.coins.join(', ') || 'none'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function InverseCoinChange() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Coins only add ways at their own amount, so scanning amounts in order decides each denomination exactly once.</p>
  </>} />
}
