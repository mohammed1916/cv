import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Prepare a force array, one entry per domino.' },
    { id: 'right', label: 'Rightward sweep', description: 'Scan left to right: R sets maximum force, L resets it, dots decay it.' },
    { id: 'left', label: 'Leftward sweep', description: 'Scan right to left and subtract the leftward force.' },
    { id: 'done', label: 'Complete', description: 'The sign of each net force gives the final direction.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Dominoes string (JSON)',
  intuition: 'We do this step and repeat it for every domino, one sweep from each side; a domino falls the way its stronger nearby push points.',
  url: 'https://leetcode.com/problems/push-dominoes/',
  complexity: 'O(n) time and O(n) space: two linear sweeps and one pass to build the answer.',
  question: "Each domino is pushed left, pushed right, or standing; find the final state after forces from neighbours settle.",
  approaches: [
    { name: "Nearest force scan", intuition: "Find the nearest push from the left and from the right for each domino and compare their distances.", time: "O(n)", space: "O(n)" },
    { name: "Step simulation", intuition: "Apply the pushes one step at a time until nothing changes.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: eight cells', input: '"R.L.RL.R"' },
    { label: 'Own: two pushers', input: '"..RR.L.LR."' },
    { label: 'Balanced', input: '"R...L"' },
    { label: 'Single dot', input: '"."' },
    { label: 'Equal forces meet in the middle', input: '"R.L"' },
    { label: 'Longest allowed (60 characters)', input: '"R..........................................................L"' },
    { label: 'Long run: 60 characters', input: '"RR.RLRLR..RRLLRRL.RRRLRLRRLLLRRLRR.LRLL.L.RRRL.R.LL.LLLRR.R."' },
  ],
}
export default function PushDominoes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Dominoes" length={run.input.length} active={step.index} valueAt={i => run.input[i]} roleAt={i => run.input[i] === '.' ? '' : run.input[i]} />
    <IndexedSequence label="Net force" length={run.input.length} active={step.index} valueAt={i => step.force[i]} roleAt={i => step.force[i] > 0 ? 'right' : step.force[i] < 0 ? 'left' : ''} />
    <output aria-label="Result">{step.phase === 'done' ? `Result: ${run.result}` : `Running force f = ${step.f}`}</output>
  </>} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p><strong>Why forces:</strong> a domino only cares about the nearest push on each side. The closer push has the larger remaining force, so subtracting the two decayed values picks the nearer one, and a tie cancels out.</p>
    <p>Pushes on {run.input.length} dominoes; positive = R, negative = L.</p>
  </>} />
}
