import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SwapWindowView from './SwapWindowView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3962,
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the best total.' },
    { id: 'window', label: 'Window', description: 'Sum the window before any swap.' },
    { id: 'swap', label: 'Swap', description: 'Pull the largest outside values in for the smallest inside values.' },
    { id: 'record', label: 'Record', description: 'Keep the best window total.' },
    { id: 'done', label: 'Result', description: 'Report the best subarray sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (e.g. {"nums":[-3,4,-1,5],"k":1})',
  url: 'https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/',
  complexity: 'O(n^3 log n) for this trace, which sorts for every window. The official limit is 1500 values.',
  question: "Swap up to k pairs of positions, then choose a contiguous block with maximum sum.",
  approaches: [
    { name: "Window with weakest-for-strongest trades", intuition: "For each block, swap its weakest values with the strongest outside values while each trade still gains.", time: "O(n^3 log n) in this trace", space: "O(n)" },
  ],
  examples: [
    { label: 'One swap', input: '{"nums":[-3,4,-1,5],"k":1}' },
    { label: 'Two swaps', input: '{"nums":[2,-7,-4,6,-1],"k":2}' },
    { label: "Single value", input: '{"nums":[-5],"k":1}' },
    { label: "Equal values with one swap", input: '{"nums":[4,4,-2,4],"k":1}' },
    { label: "Extreme values at both limits", input: '{"nums":[20,-20,20,-20,20,-20,20,-20,20,-20],"k":5}' },
    { label: "Long run: 10 values", input: '{"nums":[11,6,5,-7,17,-18,-16,-3,-19,-13],"k":4}' },
  ],
}

const renderTrace = ({ run, step }) => <SwapWindowView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MaximumSubarraySumAfterAtMostKSwaps() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ run, step }) => (
    <p>
      Swaps only help when a large value from outside the window replaces a small value inside it, so each window pairs its smallest values with the largest outside values. {step.message} {run ? `Best sum: ${run.result}.` : ''}
    </p>
  )} />
}
