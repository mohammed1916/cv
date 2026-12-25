import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import TwoBagGridView from './TwoBagGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3647',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with items, w1 and w2 (e.g. {"items":[4,3,2],"w1":5,"w2":4})',
  url: 'https://leetcode.com/problems/maximum-weight-in-two-bags/',
  complexity: 'O(n × w1 × w2) time and O(w1 × w2) space for n items. The visualization caps there at 8 items, weights up to 9 and capacities up to 12; the official bounds are not verified here.',
  question: "Distribute items between two bags with separate capacities to maximize their total weight.",
  approaches: [
    { name: "Two-dimensional knapsack", intuition: "Fill a table indexed by the remaining capacity of each bag, item by item.", time: "O(n * w1 * w2)", space: "O(w1 * w2)" },
  ],
  examples: [
    { label: 'Split across bags', input: '{"items":[4,3,2],"w1":5,"w2":4}' },
    { label: 'No room', input: '{"items":[1,2,3],"w1":0,"w2":0}' },
    { label: 'Both bags full', input: '{"items":[5,5,5],"w1":5,"w2":5}' },
    { label: 'One item, empty bags', input: '{"items":[1],"w1":0,"w2":0}' },
    { label: 'Equal items and capacities', input: '{"items":[3,3,3],"w1":3,"w2":3}' },
    { label: 'Largest items and capacities', input: '{"items":[9,9,9,9,9,9,9,9],"w1":12,"w2":12}' },
    { label: 'Long run: 8 items', input: '{"items":[9,1,4,5,5,1,3,6],"w1":5,"w2":7}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <TwoBagGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3647Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderStateVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
