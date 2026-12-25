import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Prepare a right-to-left sweep.' },
    { id: 'sum', label: 'Suffix sum', description: 'Add this shift to the running total mod 26.' },
    { id: 'shift', label: 'Rotate letter', description: 'Rotate the letter by the running total.' },
    { id: 'done', label: 'Complete', description: 'Join the shifted letters.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'String and shifts (JSON)',
  url: 'https://leetcode.com/problems/shifting-letters/',
  complexity: 'O(n) time and O(n) space, instead of the O(n^2) cost of applying every shift to its prefix.',
  question: "Each shift value shifts every letter up to its index; apply all shifts cyclically to the string.",
  approaches: [
    { name: "Suffix sums of shifts", intuition: "The total shift for each position is a suffix sum, taken mod 26.", time: "O(n)", space: "O(1) besides output" },
  ],
  examples: [
    { label: 'Five letters, varied shifts', input: '{"s":"hello","shifts":[1,0,4,1,2]}' },
    { label: 'Wrap-around letters', input: '{"s":"zzz","shifts":[1,1,1000000000]}' },
    { label: 'Large shifts', input: '{"s":"zebra","shifts":[1000000000,25,26,27,1]}' },
    { label: 'Single letter, no shift', input: '{"s":"a","shifts":[0]}' },
    { label: 'Zero shifts leave text unchanged', input: '{"s":"abc","shifts":[0,0,0]}' },
    { label: 'Longest string, largest shifts', input: '{"s":"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz","shifts":[1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000,1000000000]}' },
    { label: 'Long run: 40 letters', input: '{"s":"hxfmjommubvsqalwatctwgbihdahkjqjtudvkdyk","shifts":[58100,25576,15983,44864,29754,24216,1845,36136,15348,29400,56520,22056,42983,1311,45147,43295,33401,5741,2596,45789,31980,26576,54269,64145,8536,19123,12735,35062,59498,10730,33626,22077,61151,38781,27828,43705,34494,27448,32583,56909]}' },
  ],
}
export default function ShiftingLetters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Original letters" length={run.input.s.length} active={step.index} valueAt={i => run.input.s[i]} />
    <IndexedSequence label="Shifts" length={run.input.s.length} active={step.index} valueAt={i => run.input.shifts[i]} />
    <IndexedSequence label="Result so far" length={run.input.s.length} active={step.index} valueAt={i => step.res[i]} roleAt={i => (step.index >= 0 && i > step.index ? 'done' : '')} />
    <output aria-label="Total">Suffix sum mod 26: {step.total}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why mod 26 is safe:</strong> rotating by 26 returns to the same letter, so only the remainder matters. Reducing at every step keeps the running sum small even though shifts reach 1,000,000,000.</p>
  </>} />
}
