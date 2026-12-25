import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2160',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Four-digit number (1000 to 9999)',
  url: 'https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/',
  complexity: 'O(1) time for four digits; the sort is constant-sized.',
  question: "Split the four digits of a number into two new numbers using each digit once, so that the sum of the two numbers is as small as possible.",
  approaches: [
    { name: "Sort and interleave", intuition: "Sort the four digits and alternate them between the two numbers, so the two smallest digits become the tens digits.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Repeated digit', input: '4441' },
    { label: 'Zero present', input: '7306' },
    { label: 'Smallest number', input: '1000' },
    { label: 'All digits equal', input: '2222' },
    { label: 'Largest number', input: '9999' },
    { label: 'Descending digits', input: '9753' },
  ],
}

const renderVisual = ({ step }) => (
        <>
          <IndexedSequence label="Sorted digits (number one takes positions 0 and 2, number two takes 1 and 3)" length={step.digits.length} valueAt={i => step.digits[i]} active={-1} roleAt={i => (i === 0 || i === 2 ? 'number one' : 'number two')} />
          <p>Number one: {step.new1.join('') || '–'} · number two: {step.new2.join('') || '–'} · total: {step.total ?? '–'}</p>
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

export default function Problem2160Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Digits are placed into tens and units positions so that the two numbers together have the smallest possible total.</p>}
    />
  )
}
