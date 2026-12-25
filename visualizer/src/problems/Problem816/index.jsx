import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Strip the parentheses.' },
    { id: 'split', label: 'Place comma', description: 'Choose the split between the two numbers.' },
    { id: 'make', label: 'Place decimal', description: 'List the legal numbers each half can form.' },
    { id: 'combine', label: 'Combine', description: 'Pair every left option with every right option.' },
    { id: 'done', label: 'Complete', description: 'Return all coordinates.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'String s (JSON)',
  url: 'https://leetcode.com/problems/ambiguous-coordinates/',
  complexity: 'O(n^3) for the splits, decimal positions and string building; the output itself is the dominant cost.',
  question: "Given a digit string with one comma inserted and parentheses around it, list every coordinate pair that the string could have come from.",
  intuition: "We try each place for the comma, then list the canonical number forms each half can take. Every legal left-right pair is one original coordinate.",
  approaches: [
    { name: "Split and enumerate", intuition: "Try every split point, list the valid number forms for each half (with optional decimal point), then combine them.", time: "O(n^3) for n digits", space: "O(output)" },
  ],
  examples: [
    { label: 'Four digits with zeros', input: '"(7089)"' },
    { label: 'Five digits with a zero', input: '"(10203)"' },
    { label: 'Two equal digits', input: '"(55)"' },
    { label: 'Trailing zeros', input: '"(100)"' },
    { label: 'Two digits, equal', input: '"(11)"' },
    { label: 'Leading zero', input: '"(01)"' },
    { label: 'Longest allowed (7 digits)', input: '"(9999999)"' },
    { label: 'Long run: 7 digits', input: '"(4850854)"' },
  ],
}
export default function AmbiguousCoordinates() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Digits (comma goes before the highlighted split)" length={step.digits.length} active={step.split} valueAt={i => step.digits[i]} roleAt={i => step.split > 0 ? (i < step.split ? 'left' : 'right') : ''} />
    <IndexedSequence label="Left options" length={step.leftOpts.length} active={-1} valueAt={i => step.leftOpts[i]} />
    <IndexedSequence label="Right options" length={step.rightOpts.length} active={-1} valueAt={i => step.rightOpts[i]} />
    <IndexedSequence label="Coordinates so far" length={step.res.length} active={step.res.length - 1} valueAt={i => step.res[i]} />
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Rules:</strong> the integer part cannot start with 0 unless it is exactly "0", and the fractional part cannot end with 0. Those two checks exclude every non-canonical spelling.</p>
  </>} />
}
