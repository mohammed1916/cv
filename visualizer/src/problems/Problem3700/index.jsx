import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Length 2', description: 'Count the length-2 arrays by their last value and last step direction.' },
    { id: 'extend', label: 'Extend', description: 'Apply one step of the recurrence to every last value.' },
    { id: 'done', label: 'Complete', description: 'Add every up and down count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, l and r (JSON), for example {"n":3,"l":1,"r":3}',
  url: 'https://leetcode.com/problems/number-of-zigzag-arrays-ii/',
  complexity: 'O(m^3 log n) time for m = r - l + 1 values, using matrix exponentiation. The visualization runs the step recurrence and caps n and r at 12.',
  question: "Count zigzag arrays of a given length with values in a range, for larger lengths.",
  approaches: [
    { name: "Matrix power", intuition: "Express the step rule as a matrix and raise it to the power n with repeated squaring.", time: "O(m^3 log n)", space: "O(m^2)" },
  ],
  examples: [
    { label: 'Six nodes, window three to five', input: '{"n":6,"l":3,"r":5}' },
    { label: 'Four nodes, tight window', input: '{"n":4,"l":1,"r":2}' },
    { label: 'Smallest range', input: '{"n":3,"l":1,"r":2}' },
    { label: 'Full range', input: '{"n":12,"l":1,"r":12}' },
    { label: 'Odd length', input: '{"n":7,"l":2,"r":3}' },
    { label: 'Long run: n 12', input: '{"n":12,"l":5,"r":9}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label={`Ways ending at each value (up / down), length ${step.length}`} length={step.values.length}
      valueAt={index => `${step.up[index]} / ${step.down[index]}`} active={-1}
      indexOffset={step.values[0]} />
    <output aria-label="Total">{step.total === null ? `Arrays of length ${step.length} counted` : `Zigzag arrays: ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>The recurrence is linear, so applying it n minus 2 times is a matrix power. The matrix has one row per value and direction.</p>
    <p>Matrix exponentiation makes very large n fast. The visualization steps through the same recurrence for small n.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ZigZagArraysII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
