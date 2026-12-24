import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how many times each value appears.' },
    { id: 'group', label: 'Middle group', description: 'Use this value group as the middle of the triplet.' },
    { id: 'done', label: 'Complete', description: 'Report the number of unequal triplets.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integers 1 to 10 as a JSON array',
  url: 'https://leetcode.com/problems/number-of-unequal-triplets-in-array/',
  complexity: 'O(n) time for the grouped form. The visualization caps input at 12 entries.',
  question: "Count triplets of indices where all three values are different.",
  approaches: [
    { name: "Count by value groups", intuition: "Count the values in each group, then subtract the pairs inside each group from the total triples.", time: "O(n)", space: "O(n)" },
    { name: "Brute force triples", intuition: "Check every triple of indices.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed values', input: '[7,1,9,4,4,6]' },
    { label: 'Descending run of nine', input: '[9,8,7,6,5,4,3,2,10]' },
    { label: 'Minimum length', input: '[1,2,3]' },
    { label: 'Equal values have no triplet', input: '[6,6,6,6]' },
    { label: 'Edge values 1 and 10', input: '[1,10,1,10,5,5,5,10,1,2,3,10]' },
    { label: 'Long run: 12 items', input: '[3,10,2,5,9,9,3,2,3,4,1,10]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Array" length={run.input.length} valueAt={i => run.input[i]} roleAt={i => (run.input[i] === step.value ? 'middle' : '')} />
  <output aria-label="Triplet split">{step.value === null ? `Entries in the array: ${run.input.length}` : `Value ${step.value}: ${step.before} before, ${step.group} copies, ${step.after} after`}</output>
  <output aria-label="Triplets so far">{`Triplets so far: ${step.total}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function UnequalTriplets() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A triplet with three different values uses three different groups, so each one can be counted once by its middle group.</p>
    <p>For a middle group, every entry before it pairs with every entry after it, and any one of the group&apos;s own copies can be the middle entry.</p>
  </>} />
}
