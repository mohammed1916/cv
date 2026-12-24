import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'setup', label: 'Setup', description: 'Find how often both drones are blocked together.' },
    { id: 'check', label: 'Check', description: 'Test whether this total time has enough free hours.' },
    { id: 'done', label: 'Result', description: 'Report the first total time that works.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with d (two delivery counts) and r (two recharge periods)',
  url: 'https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/',
  complexity: 'O(T) checks with O(1) arithmetic each, where T is the answer; the visualization stops at 1000.',
  question: "Find the smallest total time at which two drones, each blocked on multiples of its recharge period, can both finish their deliveries in free hours.",
  approaches: [
    { name: "Linear search over total time", intuition: "Test each total time T in turn, counting each drone's free hours and the hours where at least one drone is free.", time: "O(T) checks with O(1) arithmetic", space: "O(1)" },
    { name: "Binary search on total time", intuition: "Feasibility only improves as T grows, so the first feasible T can be found by halving the search range.", time: "O(log max) checks", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"d":[2,2],"r":[2,2]}' },
    { label: 'Mixed periods', input: '{"d":[1,1],"r":[2,3]}' },
    { label: 'Smallest periods', input: '{"d":[1,1],"r":[2,2]}' },
    { label: 'Equal periods tie', input: '{"d":[3,3],"r":[4,4]}' },
    { label: 'Largest periods', input: '{"d":[20,20],"r":[10,10]}' },
    { label: 'Long run: large periods', input: '{"d":[19,20],"r":[9,10]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="hour" length={Math.max(step.time, 1)} valueAt={i => (i + 1 === step.time ? 'T' : i + 1)}
      active={step.time - 1} roleAt={i => (run.input.r.some(p => (i + 1) % p === 0) ? 'recharge' : 'free')} />
    <AnswerRangeBar title="Total time search" min={1} max={Math.max(step.time, 1)} low={Math.max(1, step.time)} high={Math.max(1, step.time)} probe={step.time > 0 ? step.time : null} verdict={step.feasible} />
    <output aria-label="Feasibility">{step.feasible === null ? 'Setting up.' : `T = ${step.time}: ${step.feasible ? 'feasible' : 'not feasible'}`}</output>
  </>

const renderReasoning = () => <>
    <p>A drone is blocked at each multiple of its recharge period. Counting its free hours in 1..T is a subtraction.</p>
    <p>Two drones need the free hours to be disjoint. The schedule exists exactly when each drone has enough hours, and together they have enough hours where at least one is free.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumTimeToCompleteAllDeliveries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
