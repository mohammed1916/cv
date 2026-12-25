import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the grid and an empty load.' },
    { id: 'place', label: 'Place', description: 'Load one more container.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (1 to 10), w (1 to 10) and maxWeight (0 to 200) (JSON)',
  url: 'https://leetcode.com/problems/maximum-containers-on-a-ship/',
  complexity: 'O(min(n * n, maxWeight / w)) time. The visualization caps the grid at 10 by 10.',
  question: "Load containers onto a ship with a weight limit and maximize how many fit.",
  approaches: [
    { name: "Greedy by weight", intuition: "Place the lightest containers first until the limit is reached.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":3,"w":2,"maxWeight":7}' },
    { label: 'Example 2', input: '{"n":3,"w":3,"maxWeight":7}' },
    { label: 'Smallest case', input: '{"n":1,"w":1,"maxWeight":0}' },
    { label: 'Zero capacity', input: '{"n":3,"w":5,"maxWeight":0}' },
    { label: 'Equal items', input: '{"n":4,"w":3,"maxWeight":6}' },
    { label: 'Largest limits', input: '{"n":10,"w":10,"maxWeight":200}' },
    { label: 'Long run: 10 items, capacity 137', input: '{"n":10,"w":7,"maxWeight":137}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Containers placed" length={step.count} valueAt={() => run.input.w}
      active={step.count - 1} roleAt={() => 'placed'} />
    <output aria-label="Load">{`Load ${step.load} of ${run.input.maxWeight}, containers ${step.count} of ${run.input.n * run.input.n}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ShipContainers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>All containers weigh the same, so the answer depends only on how many fit under the limit, capped by the number of grid cells.</p>
    <p>Adding containers one at a time and stopping at the first one that would overload the ship gives that count directly.</p>
  </>} />
}
