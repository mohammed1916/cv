import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import SlidingSortView from './SlidingSortView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Slide', description: 'Start the window at the left edge.' },
    { id: 'window', label: 'Compare', description: 'Sort a copy of the window.' },
    { id: 'left', label: 'Left edge', description: 'Find the first mismatch.' },
    { id: 'right', label: 'Right edge', description: 'Find the last mismatch.' },
    { id: 'record', label: 'Record', description: 'Store the segment length.' },
    { id: 'done', label: 'Result', description: 'Report every window answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers) and k (window length)',
  url: 'https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/',
  complexity: 'O(n * k log k) time for this direct version, which sorts each window copy. The visualization caps nums at 12 values.',
  question: "Find the shortest subarray in each sliding window that must be sorted to sort the whole window.",
  approaches: [
    { name: "Sort each window", intuition: "Sort each window copy and find the first and last mismatch.", time: "O(n k log k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Mixed window', input: '{"nums":[1,3,2,4,5],"k":3}' },
    { label: 'Reversed run', input: '{"nums":[3,2,1,6],"k":3}' },
    { label: 'One value, window 1', input: '{"nums":[4],"k":1}' },
    { label: 'Equal values', input: '{"nums":[6,6,6,6],"k":2}' },
    { label: 'Window spans all values', input: '{"nums":[9,1,9,1,9,1,9,1,9,1,9,1],"k":12}' },
    { label: 'Long run: 12 values', input: '{"nums":[1,5,6,9,7,2,7,9,3,4,7,7],"k":4}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => {
      const l = step.start >= 0 && step.left >= 0 ? step.start + step.left : -1
      const r = step.start >= 0 && step.right >= 0 ? step.start + step.right : -1
      if (i === l) return 'l'
      if (i === r) return 'r'
      return step.start >= 0 && i >= step.start && i < step.start + run.input.k ? 'window' : ''
    }} />
    <SlidingSortView run={run} step={step} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function SmallestSubarrayToSortInEverySlidingWindow() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderStateVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>A window is repaired exactly by sorting the span between its first and last mismatch with the sorted copy.</p>
    </>} />
}
