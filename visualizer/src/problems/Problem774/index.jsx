import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bracket', description: 'The answer is between 0 and the largest gap.' },
    { id: 'check', label: 'Test a limit', description: 'Count the stations needed if no gap may exceed the limit.' },
    { id: 'done', label: 'Converged', description: 'The smallest feasible limit is found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Station positions and k (JSON)',
  url: 'https://leetcode.com/problems/minimize-max-distance-to-gas-station/',
  complexity: 'O(n log(range / precision)) time. The visualization caps input at 20 stations and runs a fixed 50 iterations.',
  question: "Place k new gas stations to minimise the largest gap between neighbouring stations.",
  approaches: [
    { name: "Binary search on the gap", intuition: "Binary search the largest allowed gap, count the stations each gap needs and compare with k.", time: "O(n log W)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"stations":[1,2,3,4,5,6,7,8,9,10],"k":9}' },
    { label: 'Example 2', input: '{"stations":[23,24,36,39,46,56,57,65,84,98],"k":1}' }, { label: 'Two stations, one gap', input: '{"stations":[0,1],"k":1}' }, { label: 'Evenly spaced tie', input: '{"stations":[0,10,20,30],"k":3}' }, { label: 'Full range, k = 10', input: '{"stations":[0,1000],"k":10}' }, { label: 'Long run: 20 stations', input: '{"stations":[34,86,173,231,262,263,392,437,440,442,502,521,553,622,662,730,812,826,901,920],"k":10}' },
  ],
}

export default function MinimizeMaxDistance() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Gaps between stations" length={run.gaps.length} valueAt={i => run.gaps[i]} />
    <AnswerRangeBar title="Largest allowed gap" min={0} max={Math.max(...run.gaps)} low={step.lo} high={step.hi} probe={step.mid} verdict={step.feasible} />
    <output aria-label="Limit">
      {`Limit range [${step.lo.toFixed(4)}, ${step.hi.toFixed(4)}]`}
      {step.mid !== null && `, testing ${step.mid.toFixed(4)}: ${step.feasible ? 'feasible' : 'not feasible'}`}
    </output>
  </>} renderReasoning={() => <>
    <p>For a fixed limit, a gap of length g needs ceil(g / limit) - 1 new stations. If the total is at most k, the limit is achievable, and a smaller one may be too.</p>
    <p>Binary search on the limit narrows the answer to the smallest achievable value.</p>
  </>} />
}
