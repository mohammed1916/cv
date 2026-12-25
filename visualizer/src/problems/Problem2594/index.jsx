import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the time range from one minute to the fastest single-mechanic time.' },
    { id: 'probe', label: 'Probe', description: 'Count the cars repaired in the middle time.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest time that repairs every car.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with ranks and cars',
  url: 'https://leetcode.com/problems/minimum-time-to-repair-cars/',
  complexity: 'O(m log(min rank * cars^2)) time for m mechanics. The visualization caps input at 4 mechanics and 10 cars.',
  question: "Mechanics with ranks repair cars; find the least time that lets all cars be repaired.",
  approaches: [
    { name: "Binary search on time", intuition: "Test whether a time is enough for the mechanics to repair all cars, using the rank formula.", time: "O(m log(min rank * cars^2))", space: "O(1)" },
  ],
  examples: [
    { label: 'Three mechanics, five cars', input: '{"ranks":[6,2,7],"cars":5}' },
    { label: 'Equal mechanics, eight cars', input: '{"ranks":[3,3,3,3],"cars":8}' },
    { label: 'Single mechanic one car', input: '{"ranks":[3],"cars":1}' },
    { label: 'Equal mechanic ranks', input: '{"ranks":[2,2,2],"cars":5}' },
    { label: 'Largest ranks and cars', input: '{"ranks":[8,8,8,8],"cars":10}' },
    { label: 'Long run: four mechanics ten cars', input: '{"ranks":[7,2,6,1],"cars":10}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Mechanic ranks" length={run.input.ranks.length} valueAt={i => run.input.ranks[i]} active={-1}
      roleAt={() => ''} />
    <output aria-label="Search">{step.mid === null ? `Time range ${step.low} to ${step.high}` : `Time range ${step.low} to ${step.high}, probe ${step.mid} minutes repairs ${step.repaired} of ${run.input.cars} cars`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumRepairTime() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>More time never repairs fewer cars, so the smallest time that reaches the target is found by binary search on the time.</p>
  </>} />
}
