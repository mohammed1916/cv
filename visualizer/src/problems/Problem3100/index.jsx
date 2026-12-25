import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the full bottles and the first exchange cost.' },
    { id: 'drink', label: 'Drink', description: 'Drink every full bottle and collect the empties.' },
    { id: 'exchange', label: 'Exchange', description: 'Trade empties for a full bottle; the cost rises by one.' },
    { id: 'done', label: 'Complete', description: 'Report the total drunk.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with numBottles and numExchange',
  url: 'https://leetcode.com/problems/water-bottles-ii/',
  complexity: 'O(answer) time for the drink rounds, which is small for the capped inputs.',
  question: "Count the total drinks possible when full bottles are drunk and empties can be exchanged for new full bottles at a rising exchange cost.",
  approaches: [
    { name: "Simulate drinking rounds", intuition: "Each round drinks every full bottle, then trades empties for one more bottle while the exchange cost allows.", time: "O(answer)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"numBottles":7,"numExchange":4}' },
    { label: 'Example 2', input: '{"numBottles":5,"numExchange":2}' },
    { label: "Single bottle, no exchange", input: "{\"numBottles\":1,\"numExchange\":2}" },
    { label: "Too few to exchange", input: "{\"numBottles\":3,\"numExchange\":5}" },
    { label: "Largest bottles, one per exchange", input: "{\"numBottles\":100,\"numExchange\":1}" },
    { label: "Long run: 97 bottles", input: "{\"numBottles\":97,\"numExchange\":3}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <output aria-label="Bottles">{`Full ${step.full}, empty ${step.empty}, next exchange costs ${step.cost}, drunk ${step.drunk}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function WaterBottlesII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each round drinks every full bottle, then trades the empties for one more full bottle when there are enough of them.</p>
    <p>The exchange cost rises by one after every trade, so each later trade needs more empties.</p>
  </>} />
}
