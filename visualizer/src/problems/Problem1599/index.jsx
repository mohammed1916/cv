import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No rotations have run yet.' },
    { id: 'rotate', label: 'Rotate', description: 'Board up to four from the queue and pay the running cost.' },
    { id: 'record', label: 'New best', description: 'This rotation beats the best profit so far.' },
    { id: 'done', label: 'Complete', description: 'Report the best rotation count, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with customers, boardingCost and runningCost',
  url: 'https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/',
  complexity: 'O(customers + rotations) time. The visualization caps the group list at 20.',
  question: "Find the number of rotations of a Ferris wheel that gives the maximum profit.",
  approaches: [
    { name: "Simulate rotations", intuition: "Board up to four groups per rotation, keep a running profit, and remember the best rotation.", time: "O(customers + rotations)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four rounds with a gap', input: '{"customers":[12,8,0,5],"boardingCost":9,"runningCost":11}' },
    { label: 'Late crowd, cheap running', input: '{"customers":[3,25,18],"boardingCost":8,"runningCost":6}' },
    { label: "Single group", input: "{\"customers\":[4],\"boardingCost\":5,\"runningCost\":6}" },
    { label: "Running and boarding cost equal", input: "{\"customers\":[2,2],\"boardingCost\":3,\"runningCost\":3}" },
    { label: "Twenty large groups", input: "{\"customers\":[50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50],\"boardingCost\":100,\"runningCost\":0}" },
    { label: "Long run: 20 groups", input: "{\"customers\":[5,20,10,4,42,16,18,50,2,33,25,40,2,8,21,27,22,48,25,23],\"boardingCost\":82,\"runningCost\":9}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Profit after each rotation" length={step.profits.length} valueAt={i => step.profits[i]}
      active={step.rotation - 1} roleAt={i => (i === step.bestRotation - 1 ? 'best' : '')} />
    <output aria-label="Queue">{`Rotation ${step.rotation}, waiting ${step.waiting}, best ${step.best} at rotation ${step.bestRotation}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CentennialWheel() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each rotation boards at most four people from the queue. The profit after each rotation is boarding income minus the running cost so far.</p>
    <p>A later rotation only replaces the answer when its profit is strictly larger, so ties keep the earliest rotation.</p>
  </>} />
}
