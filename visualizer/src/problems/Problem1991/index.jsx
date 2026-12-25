import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1991',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer array (JSON)',
  url: 'https://leetcode.com/problems/find-the-middle-index-in-array/',
  complexity: 'O(n) time and O(1) extra space: one total and one running left sum.',
  question: "Find the leftmost index where the sum of values to its left equals the sum to its right.",
  approaches: [
    { name: "Prefix sums", intuition: "Compare the running left sum with total minus left minus the current value at each index.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Several balances, first wins', input: '[-2,5,-3,0,0]' },
    { label: 'Zero balance', input: '[0,0,0]' },
    { label: 'No balance', input: '[1,2,4]' },
    { label: 'Balance at the last index', input: '[1,-1,0]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { nums, total, index, left, right, answer } = step.snapshot
    return <>
      <IndexedSequence
        label="Values; the sum left of the current index is shaded"
        length={nums.length}
        active={index >= 0 ? index : -1}
        valueAt={i => nums[i]}
        roleAt={i => (index < 0 ? '' : i < index ? 'left' : i > index ? 'right' : '')}
      />
      <p>Total <strong>{total}</strong>. At index <strong>{index >= 0 ? index : '-'}</strong>: left sum <strong>{left}</strong>, right sum <strong>{right ?? '-'}</strong>.</p>
      {answer >= 0 && <p>Answer found: <strong>{answer}</strong>.</p>}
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

export default function FindMiddleIndex() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <p>The right sum is never summed again: it equals the total minus the left sum minus the current value, so each index is checked in constant time.</p>} />
}
