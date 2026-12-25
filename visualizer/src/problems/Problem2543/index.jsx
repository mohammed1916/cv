import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at (1, 1) and read the target.' },
    { id: 'gcd', label: 'GCD', description: 'Compute the gcd of the target coordinates.' },
    { id: 'check', label: 'Power of two', description: 'Test whether the gcd is a power of two.' },
    { id: 'done', label: 'Answer', description: 'Report whether the target is reachable.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with targetX and targetY (1 to 1000)',
  url: 'https://leetcode.com/problems/check-if-point-is-reachable/',
  complexity: 'O(log(max(targetX, targetY))) time and O(1) space.',
  question: "Decide whether a point is reachable from (1, 1) using the allowed coordinate moves.",
  approaches: [
    { name: "GCD and power of two check", intuition: "The point is reachable exactly when the gcd of its coordinates is a power of two.", time: "O(log(max(x, y)))", space: "O(1)" },
  ],
  examples: [
    { label: 'Unequal targets', input: '{"targetX":12,"targetY":9}' },
    { label: 'Diagonal target', input: '{"targetX":6,"targetY":6}' },
    { label: 'Smallest target', input: '{"targetX":1,"targetY":1}' },
    { label: 'Equal targets', input: '{"targetX":5,"targetY":5}' },
    { label: 'Largest target on one axis', input: '{"targetX":1000,"targetY":1}' },
    { label: 'Long run: 987 by 610', input: '{"targetX":987,"targetY":610}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <table aria-label="Gcd check">
      <tbody>
        <tr><th scope="row">Target</th><td>{`(${run.targetX}, ${run.targetY})`}</td></tr>
        <tr><th scope="row">GCD</th><td>{step.g ?? 'not yet computed'}</td></tr>
      </tbody>
    </table>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReachablePoint() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => (
    <>
      <p>Subtraction moves keep the gcd of the two coordinates unchanged, and a doubling move can at most double it.</p>
      <p>Starting from (1, 1), the gcd is 1, so every reachable point has a gcd that is a power of two. The converse also holds, so the test is exact.</p>
    </>
  )} />
}
