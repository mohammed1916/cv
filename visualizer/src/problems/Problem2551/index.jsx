import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'pairs', label: 'Cut costs', description: 'A cut between two neighbours adds their two weights to the score.' },
    { id: 'sort', label: 'Sort costs', description: 'Order the cut costs from cheapest to most expensive.' },
    { id: 'low', label: 'Cheapest', description: 'The k minus 1 cheapest cuts give the lowest score.' },
    { id: 'high', label: 'Priciest', description: 'The k minus 1 most expensive cuts give the highest score.' },
    { id: 'done', label: 'Complete', description: 'The answer is the highest score minus the lowest score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with weights and k (number of bags)',
  url: 'https://leetcode.com/problems/put-marbles-in-bags/',
  complexity: 'O(n log n) time for the sort, O(n) space for the cut costs.',
  question: "Split an array into k bags by cutting adjacent pairs, and find the difference between the most and least costly splits.",
  approaches: [
    { name: "Sort adjacent cut costs", intuition: "Sort the cut costs of adjacent pairs and take the smallest and largest k minus one costs.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five marbles, two bags', input: '{"weights":[5,9,2,14,7],"k":2}' },
    { label: 'Single bag', input: '{"weights":[40,10,30,20],"k":1}' },
    { label: 'Single marble', input: '{"weights":[7],"k":1}' },
    { label: 'Equal weights', input: '{"weights":[4,4,4,4],"k":2}' },
    { label: 'Largest weights, ten picks', input: '{"weights":[100,100,100,100,100,100,100,100,100,100],"k":10}' },
    { label: 'Long run: ten marbles', input: '{"weights":[61,55,80,87,27,7,14,89,4,99],"k":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const shown = step.sorted ?? step.pairs
    const need = run.input.k - 1
    return <>
      <IndexedSequence label={step.sorted ? 'Cut costs, sorted' : 'Cut costs, in order'} length={shown.length} valueAt={i => shown[i]}
        roleAt={i => (step.sorted && i < need ? 'low' : step.sorted && i >= shown.length - need ? 'high' : '')} />
      <output aria-label="Score spread">{`Lowest score: ${step.low ?? 'not yet'}. Highest score: ${step.high ?? 'not yet'}.`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PutMarblesInBags() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A bag scores its first and last marble weights, so each cut between neighbours adds a fixed pair sum no matter which other cuts exist.</p>
    <p>The highest score takes the k minus 1 largest cut costs and the lowest takes the smallest, so the answer is their difference.</p>
  </>} />
}
