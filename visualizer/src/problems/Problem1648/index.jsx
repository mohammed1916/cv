import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the balls in each colour.' },
    { id: 'sell', label: 'Sell', description: 'Sell from the colour with the most balls; it earns that count.' },
    { id: 'done', label: 'Complete', description: 'Report the total value modulo 1e9+7.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with inventory (1 to 4 colour counts, each 1 to 8) and orders',
  url: 'https://leetcode.com/problems/sell-diminishing-valued-colored-balls/',
  complexity: 'O(orders * colours) time for the visualization. A heap gives O(orders log colours) for large inputs.',
  question: "Sell balls at the current price of their colour, which drops by one each time, to maximise revenue over a set of orders.",
  approaches: [
    { name: "Take the best colour each order", intuition: "Each order takes the colour with the highest current value; the visual steps through orders one by one.", time: "O(orders * colours)", space: "O(colours)" },
    { name: "Max heap", intuition: "Keep colour values in a max heap and pop the top for each ball.", time: "O(orders log colours)", space: "O(colours)" },
  ],
  examples: [
    { label: 'Three colours, six orders', input: '{"inventory":[2,7,4],"orders":6}' },
    { label: 'Two colours, four orders', input: '{"inventory":[1,8],"orders":4}' },
    { label: 'One colour', input: '{"inventory":[1],"orders":1}' },
    { label: 'Equal colour counts', input: '{"inventory":[2,2],"orders":4}' },
    { label: 'Full stock, 20 orders', input: '{"inventory":[8,8,8,8],"orders":20}' },
    { label: 'Long run: four colours', input: '{"inventory":[1,7,8,6],"orders":20}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Balls left per colour" length={step.counts.length} valueAt={i => step.counts[i]} active={step.index} roleAt={i => (i === step.index ? 'sold' : '')} />
    <output aria-label="Running total">{`Total value: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SellColoredBalls() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A ball sells for the number of balls of its colour still in stock, so selling from the largest pile gives the largest value and shrinks that pile by one.</p>
    <p>Selling in this greedy order is optimal because each sale reduces the best future value by the least amount possible.</p>
  </>} />
}
