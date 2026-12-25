import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Gather', description: 'Collect and sort every price.' },
    { id: 'buy', label: 'Buy', description: 'Buy the cheapest remaining item on this day.' },
    { id: 'done', label: 'Complete', description: 'Report the total spending.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Shops as rows of prices, each row from highest to lowest (JSON)',
  url: 'https://leetcode.com/problems/maximum-spending-after-buying-items/',
  complexity: 'O(m * n log(m * n)) for the sort. The visualization caps the grid at 4 by 4.',
  question: "Given rows of item prices, buy items day by day to maximise total spending, where each day's price is multiplied by the day number.",
  approaches: [
    { name: "Sort and weight by day", intuition: "Flatten all prices, sort them ascending, and multiply each by its day number.", time: "O(mn log(mn))", space: "O(mn)" },
  ],
  examples: [
    { label: 'Single shop', input: '[[3,2,1]]' },
    { label: 'Two shops', input: '[[2,1],[2,1]]' },
    { label: 'Single shop, single item', input: '[[5]]' },
    { label: 'Equal prices', input: '[[4,4],[4,4]]' },
    { label: 'Maximum shops and items', input: '[[20,20,20,20],[20,20,20,20],[20,20,20,20],[20,20,20,20]]' },
    { label: 'Long run: 4 shops, 4 items', input: '[[18,7,5,1],[19,18,14,13],[19,13,4,1],[17,17,10,1]]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
    <IndexedSequence label="Purchase order (price)" length={step.bought.length} valueAt={i => step.bought[i]}
      active={step.day - 1} roleAt={i => `day ${i + 1}`} />
    <output aria-label="Spending so far">{`Day ${step.day}, total spending ${step.total}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MaximumSpending() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Prices are multiplied by the day they are bought, so the largest multipliers should go to the largest prices and the cheapest items should come first.</p>
    <p>Each shop lists its prices from highest to lowest, so its cheapest remaining item is always at the end and is always available.</p>
  </>} />
}
