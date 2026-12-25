import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, pythonLineMap, examples } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  question: "Count the steps where the flipped bits form a prefix of ones.",
  approaches: [
    { name: "Track running maximum", intuition: "A step is aligned when the highest flipped position equals the step number.", time: "O(n)", space: "O(n)" },
  ],
  phases: [
    { id: 'scan', label: 'Scan steps', description: 'Flip one bit per step and track the highest flipped position.' },
    { id: 'done', label: 'Result', description: 'Report how many steps leave a prefix of ones.' },
  ],
  parse: parseInput, build: buildTrace, code, python, pythonLineMap,
  inputLabel: 'Flips (JSON object with flips, e.g. {"flips":[2,4,1,3]})',
  url: 'https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/',
  complexity: 'O(n) time and O(n) space for the visualized bit string. The visualization caps n at 50.',
  examples,
}

export default function NumberOfTimesBinaryStringIsPrefixAligned() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />}
    renderVisual={({ run, step }) => <>
      <IndexedSequence label="flips" length={run.input.flips.length} valueAt={i => run.input.flips[i]} active={step.i - 1}
        roleAt={i => (i < step.i ? 'flipped' : '')} />
      <IndexedSequence label="bits" length={run.input.flips.length} valueAt={i => step.bits[i]} active={-1}
        roleAt={i => (step.bits[i] === 1 ? 'one' : '')} />
      <RecordStateTable label="Prefix check" columns={['step', 'flipped', 'highest', 'aligned']}
        rows={Array.from({ length: step.i }, (_, k) => ({ step: k + 1, flipped: run.input.flips[k], highest: Math.max(...run.input.flips.slice(0, k + 1)), aligned: Math.max(...run.input.flips.slice(0, k + 1)) === k + 1 ? 'yes' : 'no' }))} />
      <p>Highest: {step.highest} · Aligned steps: {step.count}</p>
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>} />
}
