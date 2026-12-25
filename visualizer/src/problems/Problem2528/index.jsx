import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Compute each city power and the search range.' },
    { id: 'check', label: 'Check', description: 'A city cannot reach the target with the stations left.' },
    { id: 'place', label: 'Place', description: 'Add the missing stations as far right as their range allows.' },
    { id: 'probe', label: 'Probe', description: 'Test the middle target and narrow the range.' },
    { id: 'done', label: 'Complete', description: 'Report the best minimum power.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with stations, r and k',
  url: 'https://leetcode.com/problems/maximize-the-minimum-powered-city/',
  complexity: 'O(n log(sum + k)) time. The visualization caps input at 6 cities.',
  question: "Place k new power stations to maximise the minimum power across all cities.",
  approaches: [
    { name: "Binary search with greedy placement", intuition: "Test whether a target power is achievable by placing stations as far right as needed.", time: "O(n log(sum + k))", space: "O(n)" },
  ],
  examples: [
    { label: 'Six cities, one range step', input: '{"stations":[3,0,2,4,1,5],"r":1,"k":3}' },
    { label: 'No range (r = 0)', input: '{"stations":[1,2,0,3],"r":0,"k":2}' },
    { label: 'Single city, no extra', input: '{"stations":[3],"r":0,"k":0}' },
    { label: 'Equal stations', input: '{"stations":[2,2,2],"r":1,"k":1}' },
    { label: 'Largest values', input: '{"stations":[5,0,5,0,5,0],"r":2,"k":4}' },
    { label: 'Long run: 6 cities', input: '{"stations":[2,0,3,1,0,2],"r":1,"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Best minimum power (lo and hi)" min={step.domain[0]} max={step.domain[1]} low={step.low} high={step.high}
      probe={step.target} verdict={step.verdict} />
    <IndexedSequence label="Stations per city" length={run.input.stations.length} valueAt={i => run.input.stations[i]} active={step.city}
      roleAt={i => (i === step.city ? 'checked' : '')} />
    <IndexedSequence label="Power of each city (stations within r)" length={step.power.length} valueAt={i => step.power[i]} active={step.city}
      roleAt={i => (step.city >= 0 && i === step.city ? 'checked' : '')} />
    <output aria-label="Search">{`Target ${step.target ?? 'none'}, range lo ${step.low} to hi ${step.high}, stations left ${step.budget}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximizeMinimumPower() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The search is over the answer itself. The middle of the range is tested; a reachable middle moves lo up, an unreachable one moves hi down.</p>
    <p>For a fixed target, a missing station is placed as far right as its range allows, because that covers the most cities still to come.</p>
  </>} />
}
