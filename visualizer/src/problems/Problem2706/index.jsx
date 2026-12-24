import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No cheapest price is known yet.' },
    { id: 'scan', label: 'Scan', description: 'Compare this price with the two cheapest so far.' },
    { id: 'pair', label: 'Total', description: 'Subtract the cheapest pair from the money.' },
    { id: 'done', label: 'Result', description: 'Report the leftover or the original money.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with prices (integers) and money',
  url: 'https://leetcode.com/problems/buy-two-chocolates/',
  complexity: 'O(n) time and O(1) extra space: one pass keeps the two smallest prices.',
  question: "Given an array of prices and money, buy exactly two chocolates to leave the most money, or return the original money if not possible.",
  approaches: [
    { name: "Two smallest prices", intuition: "Find the two smallest prices in one pass, and check whether they fit the budget.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Cheap pair fits', input: '{"prices":[4,1,3,6],"money":7}' },
    { label: 'Pair too costly', input: '{"prices":[5,9],"money":12}' },
    { label: 'Two equal prices', input: '{"prices":[2,2],"money":4}' },
    { label: 'Exact budget', input: '{"prices":[10,20,30],"money":30}' },
    { label: 'Largest prices', input: '{"prices":[100,100,100,100,100,100,100,100,100,100,100,100],"money":100}' },
    { label: 'Long run: 12 prices', input: '{"prices":[96,77,50,7,80,89,18,67,28,69,42,99],"money":100}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="prices" length={run.input.prices.length} valueAt={i => run.input.prices[i]} active={step.index}
      roleAt={i => (step.first !== null && i === step.firstIndex ? 'first' : step.second !== null && i === step.secondIndex ? 'second' : '')} />
    <output aria-label="Cheapest pair">{`first = ${step.first ?? 'none'}, second = ${step.second ?? 'none'}${step.leftover !== null && step.leftover !== undefined ? `, leftover = ${step.leftover}` : ''}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function BuyTwoChocolates() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The cheapest pair of chocolates is always the two smallest prices, so one pass that tracks the two smallest values is enough.</p>
    <p>If the pair costs more than the money, the answer is the original money, because no purchase is made.</p>
  </>} />
}
