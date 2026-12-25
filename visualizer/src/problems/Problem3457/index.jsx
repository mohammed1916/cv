import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Sort the pizzas heaviest first.' },
    { id: 'odd', label: 'Odd day', description: 'Gain the heaviest remaining pizza.' },
    { id: 'even', label: 'Even day', description: 'Discard the heaviest remaining pizza and gain the next.' },
    { id: 'done', label: 'Complete', description: 'Report the total weight gained.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of 4, 8 or 12 pizza weights from 1 to 50 (JSON)',
  url: 'https://leetcode.com/problems/eat-pizzas/',
  complexity: 'O(n log n) for the sort. The visualization caps input at 12 pizzas.',
  question: "Given pizza weights, pick groups of four to maximize the total weight eaten over days.",
  approaches: [
    { name: "Sort then pick", intuition: "Sort the weights and greedily take the largest ones for each group.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Eight pizza weights', input: '[9,31,4,27,12,2,40,15]' },
    { label: 'Example 2', input: '[4,4,4,4]' },
    { label: 'Smallest group', input: '[1,2,3,4]' },
    { label: 'Equal weights tie', input: '[5,5,5,5,5,5,5,5]' },
    { label: 'Largest, extremes', input: '[50,50,50,50,1,1,1,1,25,25,25,25]' },
    { label: 'Long run: 12 pizzas', input: '[8,10,28,50,38,22,42,44,48,28,27,35]' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Pizzas, heaviest first" length={step.ranked.length} valueAt={i => step.ranked[i]}
      active={step.gain ?? -1}
      roleAt={i => (i === step.partner ? 'discarded' : step.gained.includes(i) ? 'gained' : '')} />
    <output aria-label="Weight gained so far">{`Day ${step.day}, total gained ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EatPizzas() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Odd days gain the heaviest pizza they eat, and even days gain the second heaviest, so the largest pizzas are best spent as odd-day gains.</p>
    <p>Each even day must also eat a heavier pizza that is not counted. Pairing the leftover pizzas in order lets every even day discard the pizza just above its gain.</p>
  </>} />
}
