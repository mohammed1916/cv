import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Zero', description: 'Zero is monobit, so start the count at 1.' },
    { id: 'add', label: 'All ones', description: 'Add the next number whose binary form is all ones.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Upper bound (JSON object with n)',
  url: 'https://leetcode.com/problems/count-monobit-integers/',
  complexity: 'O(log n) time and O(1) extra space.',
  question: "Count the integers from 0 to n whose binary digits are all the same.",
  approaches: [
    { name: "Count repunits", intuition: "The answer counts zero and the numbers of the form 2^L - 1 up to n.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":1}' },
    { label: 'Example 2', input: '{"n":4}' },
    { label: 'Zero', input: '{"n":0}' },
    { label: 'Two', input: '{"n":2}' },
    { label: 'Largest n', input: '{"n":1000}' },
    { label: 'Long run: n = 997', input: '{"n":997}' },
  ],
}

const renderVisualStep = ({ step }) => (
    <IndexedSequence label="Monobit values found" length={step.values.length} valueAt={i => step.values[i].toString(2)}
      active={step.values.length - 1} />
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountMonobitIntegers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The only monobit integers are 0 and the numbers 1, 3, 7, 15, ... whose binary form is all ones. Values like 2 or 4 have mixed bits.</p>
  </>} />
}
