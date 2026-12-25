import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1929',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array (e.g. [2,5,2])',
  url: 'https://leetcode.com/problems/concatenation-of-array/',
  complexity: 'O(n) time and O(n) space for the 2n output values.',
  question: "Build an array that is the given array followed by a second copy of itself.",
  intuition: "Every position i has a twin at i + n. Filling both slots in one pass builds both halves with no overwrites.",
  approaches: [
    { name: "Concatenate", intuition: "Append the array to itself.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three values', input: '[2,5,2]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Extreme values', input: '[-1000,1000]' },
    { label: 'Equal values, ten items', input: '[4,4,4,4,4,4,4,4,4,4]' },
    { label: 'Long run: 10 values', input: '[-399,-301,803,959,792,413,-39,115,-813,472]' },
  ],
}

const renderVisual = ({ run, step }) => <>
  <IndexedSequence label="Input nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
    active={step.i} roleAt={i => (i === step.i ? 'l' : '')} />
  <IndexedSequence label="Answer ans (first half, then copy)" length={step.ans.length} valueAt={i => (step.ans[i] ?? '·')}
    active={step.i >= 0 ? step.i + run.input.nums.length : -1} roleAt={i => (step.ans[i] !== null ? 'written' : '')} />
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

export default function Problem1929Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>The answer is the input followed by a second copy. Position i has a twin at i + n, where n is the input length, so one loop can write both slots for each value without overwriting anything.</p>
      <p>Appending the array twice or reading nums[k % n] for each k of the output reaches the same result; the visualization keeps the explicit two-write loop so each write can be followed.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
