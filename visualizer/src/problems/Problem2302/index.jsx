import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2302',
  phases: [
    { id: 'grow', label: 'Grow', description: 'Move r right and add its value to the window.' },
    { id: 'shrink', label: 'Shrink', description: 'Move l right while the window score is not below k.' },
    { id: 'count', label: 'Count', description: 'Every window ending at r with l as its start scores below k.' },
    { id: 'done', label: 'Result', description: 'Return the total count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [3, 1], "k": 8}',
  url: 'https://leetcode.com/problems/count-subarrays-with-score-less-than-k/',
  complexity: 'O(n) time and O(1) extra space. Each pointer moves right at most n times, since all values are positive.',
  question: "Count non-empty subarrays whose score, defined as the sum times the length, is strictly less than k.",
  approaches: [
    { name: "Sliding window", intuition: "Since all values are positive, the score grows as the window grows, so move the left pointer when the score reaches k.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Authored: boundary', input: '{"nums":[3,1],"k":8}' },
    { label: 'Authored: shrink run', input: '{"nums":[9,1,1,1],"k":12}' },
    { label: 'Authored: single value', input: '{"nums":[4],"k":5}' },
    { label: 'Authored: minimum values', input: '{"nums":[1,1,1,1],"k":3}' },
    { label: 'Authored: low threshold', input: '{"nums":[5,6,7],"k":5}' },
    { label: 'Authored: longer run, 12 values', input: '{"nums":[6,6,1,2,3,1,4,2,5,1,3,2],"k":30}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const nums = run.input.nums
    const inWindow = i => step.l >= 0 && i >= step.l && i <= step.r
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.r}
        roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : inWindow(i) ? 'window' : '')} />
      <output aria-label="Window score">{step.l >= 0 && step.r >= 0 ? `window sum ${step.total}, length ${step.r - step.l + 1}, score ${step.total * (step.r - step.l + 1)} (limit below ${run.input.k})` : `count ${step.count}`}</output>
      <p role="status">{step.message}</p>
    </>
  }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function LowScoreSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The score grows with each element, so for every right end r the windows that score below k form a block that starts at some l and ends at r.</p>
    <p>Move l right while the window is too big. Since values are positive, l never moves back, and each window ending at r adds r - l + 1 to the answer.</p>
  </>} />
}
