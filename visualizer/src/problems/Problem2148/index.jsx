import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2148',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer array as JSON',
  url: 'https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/',
  complexity: 'O(n) time and O(1) extra space beyond the bounds.',
  question: "Count the elements that have at least one strictly smaller and at least one strictly greater element in the array.",
  approaches: [
    { name: "Minimum and maximum check", intuition: "Find the minimum and maximum, then count the values strictly between them.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two in the middle', input: '[3,8,1,8,5]' },
    { label: 'All equal', input: '[6,6,6]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Two distinct values', input: '[4,2,4]' },
    { label: 'Repeated extremes', input: '[3,8,1,8,5,1,3]' },
    { label: 'Negative mix', input: '[-7,0,5,-7,12]' },
    { label: 'Long run: 40 values', input: '[-90,-53,-16,21,58,-86,-49,-12,25,62,-82,-45,-8,29,66,-78,-41,-4,33,70,-74,-37,0,37,74,-70,-33,4,41,78,-66,-29,8,45,82,-62,-25,12,49,86]' },
  ],
}

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label={`Values (smallest ${step.low}, largest ${step.high})`} length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.i} roleAt={i => step.marks[i] === 'min' ? 'min' : step.marks[i] === 'max' ? 'max' : ''} />
          <p>Counted so far: {step.count}</p>
        </>
      )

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

export default function Problem2148Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} A value counts only when it lies strictly inside the global range, so copies of the smallest or largest value are skipped.</p>}
    />
  )
}
