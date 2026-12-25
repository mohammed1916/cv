import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort the digits from smallest to largest.' },
    { id: 'deal', label: 'Deal', description: 'Alternate digits between the first number and the second number.' },
    { id: 'done', label: 'Complete', description: 'Add the two numbers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with num (2 to 8 digits as a string, no leading zero)',
  url: 'https://leetcode.com/problems/split-with-minimum-sum/',
  complexity: 'O(d log d) time for d digits, from the sort.',
  question: "Split the digits of a number into two numbers so that their sum is as small as possible.",
  approaches: [
    { name: "Sort and deal alternately", intuition: "Sort the digits and deal them alternately into the two numbers.", time: "O(d log d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"num":"4325"}' },
    { label: 'Example 2', input: '{"num":"10"}' },
    { label: 'Two digits', input: '{"num":"11"}' },
    { label: 'Repeated digits', input: '{"num":"1111"}' },
    { label: 'Largest eight digit number', input: '{"num":"99999999"}' },
    { label: 'Long run: eight digits', input: '{"num":"65255697"}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Sorted digits" length={step.digits.length} valueAt={i => step.digits[i]} active={step.index} roleAt={i => (i < step.index ? (i % 2 === 0 ? 'first' : 'second') : '')} />
    <output aria-label="Two numbers so far">{`First: ${step.first || '–'}, second: ${step.second || '–'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SplitWithMinimumSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The sum is smallest when the two numbers have the fewest digits in their leading places, which means dealing the sorted digits alternately.</p>
    <p>Leading zeros are allowed in the two numbers, so the smallest digit can start either one.</p>
  </>} />
}
