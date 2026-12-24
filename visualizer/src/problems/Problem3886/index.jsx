import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3886,
  phases: [
    { id: 'block', label: 'Blocks', description: 'Find a rotation that matches each block to its sorted slice.' },
    { id: 'divisor', label: 'Divisor', description: 'Decide whether this block length is sortable.' },
    { id: 'done', label: 'Result', description: 'Report the sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums, a list of integers from 1 to 20',
  url: 'https://leetcode.com/problems/sum-of-sortable-integers/',
  complexity: 'This visual tries each rotation of each block: at most n times k checks per divisor. The visual caps nums at 12 values.',
  question: "Split an array into equal blocks for each divisor and add up the divisors whose blocks can be rotated into sorted order.",
  approaches: [
    { name: "Try rotations per divisor", intuition: "For each divisor, try each rotation of each block and check the result.", time: "O(n * k) per divisor", space: "O(n)" },
  ],
  examples: [
    { label: 'Example A', input: '{"nums":[4,5,1,2]}' },
    { label: 'Example B', input: '{"nums":[2,1,3,4]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4]}' },
    { label: 'Extreme values', input: '{"nums":[20,1,20,1,20,1,20,1,20,1,20,1]}' },
    { label: 'Long run: 12 values', input: '{"nums":[7,15,5,15,20,20,20,9,20,4,18,4]}' },
  ],
}

const renderTrace = ({ run, step }) => {
    const n = run.input.nums.length
    const inBlock = index => step.start !== null && step.start !== undefined && index >= step.start && index < step.start + step.k
    return <>
      <IndexedSequence label={step.k ? `nums, split into blocks of length ${step.k}` : 'nums (no block length chosen yet)'} length={n}
        active={step.start !== null && step.start !== undefined ? step.start : -1}
        valueAt={index => run.input.nums[index]}
        roleAt={index => !step.k ? '' : inBlock(index) ? (index === step.start ? 'l' : index === step.start + step.k - 1 ? 'r' : 'in block') : ''} />
      {step.want && <IndexedSequence label={`Sorted target for this block (positions ${step.start}–${step.start + step.k - 1})`} length={step.want.length}
        valueAt={offset => step.want[offset]} roleAt={() => step.rotation >= 0 ? `rotate ${step.rotation}` : 'no match'} />}
      <output aria-label="Sum so far">{`Total ${step.total}. ${step.message}`}</output>
    </>
  }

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

export default function SumOfSortableIntegers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Sorting the whole array means every block must hold exactly the sorted values for its positions, and it must be a rotation of them.</p>
    <p>A divisor counts only when every block works, and the answer sums those divisors.</p>
  </>} />
}
