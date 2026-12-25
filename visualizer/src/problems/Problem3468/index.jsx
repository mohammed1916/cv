import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'First value', description: 'The first copy value can be anywhere in its own bound.' },
    { id: 'narrow', label: 'Narrow', description: 'Each later position shifts the allowed range of the first value.' },
    { id: 'done', label: 'Complete', description: 'Count the first values that survive every bound.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with original and bounds (JSON)',
  url: 'https://leetcode.com/problems/find-the-number-of-copy-arrays/',
  complexity: 'O(n) time and O(1) space. The visualization caps the array at 10 values.',
  question: "Count the arrays that match a pattern of differences and fall inside given bounds.",
  approaches: [
    { name: "DP over allowed values", intuition: "Track how many ways each value can appear at each position within the bounds.", time: "O(n * range)", space: "O(range)" },
  ],
  examples: [
    { label: 'Three elements, mixed bounds', input: '{"original":[4,-2,7],"bounds":[[1,6],[-3,0],[5,9]]}' },
    { label: 'Two equal elements', input: '{"original":[10,10],"bounds":[[0,20],[9,11]]}' },
    { label: 'Single element', input: '{"original":[3],"bounds":[[0,5]]}' },
    { label: 'Equal values with equal bounds', input: '{"original":[4,4,4],"bounds":[[0,8],[0,8],[0,8]]}' },
    { label: 'Extreme values and bounds', input: '{"original":[-40,40],"bounds":[[-40,40],[-40,40]]}' },
    { label: 'Pinned bounds', input: '{"original":[7,-2,0],"bounds":[[7,7],[-2,-2],[0,0]]}' },
    { label: 'Long run: 10 elements', input: '{"original":[38,35,13,-35,30,37,26,-6,5,-26],"bounds":[[-4,21],[-27,-3],[-11,10],[-37,-19],[15,30],[-27,26],[-5,33],[-11,-10],[-30,25],[-26,-18]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="original" length={run.input.original.length} valueAt={index => run.input.original[index]}
      active={step.index < run.input.original.length ? step.index : -1} />
    <output aria-label="Range">{`First copy value: ${step.low} to ${step.high}, count ${Math.max(0, step.high - step.low + 1)}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CopyArrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A copy must keep every difference of the original, so each copy value is the first copy value plus a fixed shift.</p>
    <p>Each bound then limits the first value to an interval, and the answer is the size of the intersection of those intervals.</p>
  </>} />
}
