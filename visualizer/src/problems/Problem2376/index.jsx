import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Shorter', description: 'Count the distinct-digit numbers with fewer digits than n.' },
    { id: 'digit', label: 'Digit', description: 'Walk the digits of n and count the smaller choices at each position.' },
    { id: 'done', label: 'Complete', description: 'Report the count of special integers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An integer n from 1 to 100000, for example 135',
  url: 'https://leetcode.com/problems/count-special-integers/',
  complexity: 'O(d * 10) time for d digits of n. The visualization caps n at 100000.',
  question: "Count the integers from one to n whose digits are all different.",
  approaches: [
    { name: "Digit DP", intuition: "Build the number digit by digit, tracking the set of used digits and whether it is still below n.", time: "O(d * 10)", space: "O(d)" },
  ],
  examples: [
    { label: 'Own: 137', input: '137' },
    { label: 'Input 23', input: '23' },
    { label: 'Single number', input: '1' },
    { label: 'Smallest pair', input: '2' },
    { label: 'Largest allowed n', input: '100000' },
    { label: 'Long run: n = 99991', input: '99991' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits of n" length={String(run.input).length} valueAt={index => String(run.input)[index]} active={step.index} />
    <output aria-label="Special count">{`Special integers so far: ${step.count}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function SpecialIntegers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A special integer has no repeated digit. Shorter numbers can be counted with simple arithmetic, since every position after the first is an ordered choice of unused digits.</p>
    <p>For n itself, each smaller digit at a position leaves a block of completions, and the walk stops at the first repeated digit of n.</p>
  </>} />
}
