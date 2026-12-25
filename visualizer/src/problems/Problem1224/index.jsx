import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with empty count and frequency tables.' },
    { id: 'add', label: 'Add value', description: 'Raise the count of the next value by one.' },
    { id: 'check', label: 'Check prefix', description: 'Test whether removing one element makes every count equal.' },
    { id: 'done', label: 'Complete', description: 'Report the longest fair prefix.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers 1 to 5 (JSON array, up to 12 entries)',
  url: 'https://leetcode.com/problems/maximum-equal-frequency/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 12 entries.',
  question: "Find the longest prefix of an array where removing one element makes all counts equal.",
  approaches: [
    { name: "Count of counts", intuition: "Track each value's frequency and how many values share each frequency to test the prefix.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Balanced three counts', input: '[2,2,3,3,1,1,1]' },
    { label: 'Three equal groups', input: '[1,1,1,2,2,2]' },
    { label: 'Single value', input: '[1]' },
    { label: 'All values equal', input: '[4,4,4,4]' },
    { label: 'Long run: twelve values', input: '[4,2,5,5,1,5,5,1,1,5,1,5]' },
  ],
}

export default function MaximumEqualFrequency() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={step.index ?? -1}
      roleAt={i => (i <= step.index ? 'prefix' : '')} />
    <p aria-label="Counts">{`Counts: ${Object.entries(step.counts ?? {}).map(([v, c]) => `${v} x${c}`).join(', ') || '(none)'}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Fairness of a prefix depends only on the largest count and how many values have each count.</p>
    <p>Removing one element can fix the prefix in three ways: all values are unique, one value has the largest count and the rest are one smaller, or one singleton value is removed and the rest are equal.</p>
  </>} />
}
