import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import StockKeyView from './StockKeyView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'No group has been started.' },
    { id: 'key', label: 'Key', description: 'Subtract the index from the price.' },
    { id: 'add', label: 'Add', description: 'Add the price to its group total.' },
    { id: 'best', label: 'Best', description: 'This group now holds the largest total.' },
    { id: 'done', label: 'Result', description: 'Report the best group total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a prices list, e.g. {"prices":[4,7,2,9,5,11]}',
  url: 'https://leetcode.com/problems/maximum-linear-stock-score/',
  complexity: 'O(n) time and O(n) space with a hash map keyed by price minus index. The visualization caps the list at 12 days with prices from 1 to 30.',
  question: "Pick a subsequence of stock prices with a constant difference between price and index, and maximize its total score.",
  approaches: [
    { name: "Hash map by price minus index", intuition: "Positions sharing the same price minus index form a valid group; add each price into its group's sum and keep the maximum.", time: "O(n)", space: "O(n)" },
    { name: "Check every pair", intuition: "For each pair of indexes, check the difference and extend a chain.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed run', input: '{"prices":[4,7,2,9,5,11]}' },
    { label: 'Equal prices', input: '{"prices":[3,3,3]}' },
    { label: "Single price", input: "{\"prices\":[5]}" },
    { label: "Equal prices", input: "{\"prices\":[7,7,7,7]}" },
    { label: "Largest prices, 12 entries", input: "{\"prices\":[30,1,30,1,30,1,30,1,30,1,30,1]}" },
    { label: "Long run: 12 prices", input: "{\"prices\":[11,5,4,29,25,15,15,20,23,3,21,10]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <StockKeyView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumLinearStockScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Days with the same price-minus-index key can all be chosen, so the answer is the largest sum over one key.</p>
    </>} />
}
