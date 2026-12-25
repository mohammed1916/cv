import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Child 0 holds the ball and the pass moves right.' },
    { id: 'pass', label: 'Pass', description: 'The ball moves one child in the current direction.' },
    { id: 'turn', label: 'Turn', description: 'The ball reached an end, so the direction reverses.' },
    { id: 'done', label: 'Complete', description: 'Report the child holding the ball.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n (children) and k (seconds)',
  url: 'https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/',
  complexity: 'O(k) time for the simulation. The visualization caps k at 200.',
  question: "Find which child holds the ball after k seconds when the ball bounces between the first and last child of a line of children.",
  approaches: [
    { name: "Simulate the reflection", intuition: "The ball walks to one end and back, so the path repeats every 2(n - 1) seconds and the simulation reverses at each end.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five children, nine seconds', input: '{"n":5,"k":9}' },
    { label: 'Three children, twelve seconds', input: '{"n":3,"k":12}' },
    { label: "Two children, one second", input: "{\"n\": 2, \"k\": 1}" },
    { label: "Largest group and time", input: "{\"n\": 100, \"k\": 200}" },
    { label: "Long run: 100 children", input: "{\"n\": 100, \"k\": 137}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Children in line" length={run.input.n} valueAt={i => i} active={step.child} />
    <output aria-label="Direction">{`Second ${step.second}, direction ${step.direction > 0 ? 'right' : 'left'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BallAfterSeconds() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The ball walks to one end and then back, so the path repeats every 2(n-1) seconds.</p>
    <p>The simulation reverses direction at the first and last child, which keeps the same walk.</p>
  </>} />
}
