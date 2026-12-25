import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the least significant digits with no carry.' },
    { id: 'digit', label: 'Digit', description: 'Add the digits and carry in base -2.' },
    { id: 'done', label: 'Complete', description: 'Report the sum without leading zeros.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with arr1 and arr2, each a most-significant-first array of 0 and 1',
  url: 'https://leetcode.com/problems/adding-two-negabinary-numbers/',
  complexity: 'O(max(m, n)) time and space. The visualization caps each array at 30 digits.',
  question: "Add two numbers written in base negative two and return their base -2 digits.",
  intuition: "We do this step and repeat it until both digit arrays and the carry are used up. Add the digits from the right, keeping a base -2 carry.",
  approaches: [
    { name: "Right-to-left addition with carry", intuition: "Add digits from the least significant end, carrying with base -2 rules.", time: "O(max(m, n))", space: "O(max(m, n))" },
  ],
  examples: [
    { label: 'Own: 1001 plus 11', input: '{"arr1":[1,0,0,1],"arr2":[1,1]}' },
    { label: 'Zero', input: '{"arr1":[0],"arr2":[0]}' },
    { label: 'Single digit', input: '{"arr1":[1],"arr2":[0]}' },
    { label: 'Zero value', input: '{"arr1":[0],"arr2":[0]}' },
    { label: 'Largest input: 30 digits', input: '{"arr1":[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],"arr2":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]}' },
    { label: 'Long run: 30 digits', input: '{"arr1":[1,0,1,0,1,0,1,0,0,1,0,0,1,1,0,0,1,1,1,1,1,1,0,0,0,0,1,1,0,1],"arr2":[1,1,0,1,0,0,1,0,1,0,1,1,0,1,1,1,0,1,1,1,0,0,1,0,0,1,0,1,1,0]}' },
  ],
}

export default function NegabinarySum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Answer digits, most significant first" length={step.written.length} valueAt={index => step.written[index]} active={step.written.length - 1} />
    <output aria-label="Carry">{`Carry: ${step.carry ?? 0}`}</output>
  </>} renderReasoning={() => <>
    <p>In base -2 a carry can be negative, so each step computes the total of the two digits and the carry, then splits it into a digit of 0 or 1 and a new carry.</p>
    <p>Digits are processed from the right until both arrays and the carry are used up. Leading zeros are removed at the end.</p>
  </>} />
}
