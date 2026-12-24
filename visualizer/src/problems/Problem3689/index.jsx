import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'range', label: 'Extremes', description: 'Find the largest and smallest values.' },
    { id: 'pick', label: 'Pick', description: 'Choose the whole array k times.' },
    { id: 'done', label: 'Result', description: 'The total value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k',
  url: 'https://leetcode.com/problems/maximum-total-subarray-value-i/',
  complexity: 'O(n) time for the maximum and minimum, O(1) extra space.',
  question: "Pick values from an array to maximize a total value across k selections.",
  approaches: [
    { name: "Extremes", intuition: "Take the largest and smallest values, which gives the best total value for the selection.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[4,-2,7,1],"k":3}' },
    { label: 'Flat', input: '{"nums":[5,5],"k":2}' },
    { label: 'Single negative', input: '{"nums":[-5],"k":1}' },
    { label: 'Equal values tie', input: '{"nums":[3,3,3],"k":2}' },
    { label: 'Extreme values', input: '{"nums":[100,-100,100,-100],"k":10}' },
    { label: 'Long run: 20 values', input: '{"nums":[33,68,-35,-30,-98,-1,90,68,-39,-41,-39,-82,-89,23,16,-57,-32,-96,43,46],"k":7}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1}
      roleAt={i => (step.chosen && i === step.chosen[0] ? 'l' : step.chosen && i === step.chosen[1] ? 'r' : step.chosen && i > step.chosen[0] && i < step.chosen[1] ? 'span' : (run.input.nums[i] === step.largest ? 'largest' : (run.input.nums[i] === step.smallest ? 'smallest' : '')))} />
    <output aria-label="Total value">{`range ${step.largest} - ${step.smallest}; total so far ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>A subarray can never be wider than the whole array, so the widest possible single value is the whole array's range.</p>
    <p>Since overlaps and repeats are allowed, choosing that one subarray k times is optimal.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumTotalSubarrayValueI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
