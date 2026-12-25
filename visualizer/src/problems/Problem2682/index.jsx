import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Friend 1 holds the ball.' },
    { id: 'pass', label: 'Pass', description: 'The holder moves forward by turn times k.' },
    { id: 'repeat', label: 'Repeat', description: 'A friend receives the ball twice and the game ends.' },
    { id: 'done', label: 'Complete', description: 'Report the friends with no receipts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n and k',
  url: 'https://leetcode.com/problems/find-the-losers-of-the-circular-game/',
  complexity: 'O(n) time for the passes until a repeat. The visualization caps n at 30.',
  question: "Given n friends in a circle and a step rule, return the friends who never receive the ball, in increasing order.",
  approaches: [
    { name: "Simulate until a repeat", intuition: "Pass the ball, multiplying the step each round, and stop when a friend is reached twice.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Nine friends, k four', input: '{"n":9,"k":4}' },
    { label: 'Twelve friends, k one', input: '{"n":12,"k":1}' },
    { label: 'One friend', input: '{"n":1,"k":1}' },
    { label: 'Largest n and k', input: '{"n":30,"k":30}' },
    { label: 'Long run: n = 30, k = 7', input: '{"n":30,"k":7}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Receipts per friend (friend number in brackets is 0-based)" length={run.input.n}
      valueAt={i => step.received[i]} active={step.holder} indexOffset={0}
      roleAt={i => (step.received[i] === 0 ? 'no ball' : '')} />
    <output aria-label="Turn">{`Turn ${step.turn}, holder friend ${step.holder + 1}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CircularGameLosers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Pass number t moves the ball t times k steps. The first friend to receive it twice ends the game, and everyone else is a loser.</p>
    <p>Holding the counts in one array makes the stop condition a single check.</p>
  </>} />
}
