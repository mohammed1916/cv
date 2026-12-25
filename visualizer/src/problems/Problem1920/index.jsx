import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1920',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON permutation of 0 to n - 1 (e.g. [3,0,1,2])',
  url: 'https://leetcode.com/problems/build-array-from-permutation/',
  complexity: 'O(n) time and O(n) space for the output array.',
  question: "Build an array whose entry at each index is the value at the position named by that index in a permutation.",
  intuition: 'Read each value as an address, then copy the value stored at that address into the same position of the answer.',
  approaches: [
    { name: "Direct indexing", intuition: "Set each result entry to the permutation value at the position given by the original entry.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four values', input: '[3,0,1,2]' },
    { label: 'Shuffled', input: '[4,2,0,1,3]' },
    { label: 'Single value', input: '[0]' },
    { label: 'Two values swapped', input: '[1,0]' },
    { label: 'Identity order', input: '[0,1,2,3]' },
    { label: 'Long run: 12 shuffled values', input: '[8,6,0,1,3,7,4,11,2,9,10,5]' },
  ],
}

const renderVisual = ({ run, step }) => <>
  <IndexedSequence label="Input permutation nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
    active={step.i} roleAt={i => (i === step.i ? 'l' : i === step.target ? 'r' : '')} />
  <IndexedSequence label="Answer ans" length={step.ans.length} valueAt={i => (step.ans[i] ?? '·')}
    active={step.i} roleAt={i => (step.ans[i] !== null ? 'written' : '')} />
  <p>Blue outline (l) is the position being filled; the other outline (r) is the position nums[i] points to.</p>
</>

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

export default function Problem1920Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>Each entry of the answer is read from the permutation at the index named by the current entry. Because the input is a permutation, every index is a valid address and no two writes compete for a slot.</p>
      <p>One pass over the input fills the whole answer, so the work is linear in the length.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
