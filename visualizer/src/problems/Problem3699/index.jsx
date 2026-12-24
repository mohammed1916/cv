import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Length 2', description: 'Count the length-2 arrays by their last value and last step direction.' },
    { id: 'extend', label: 'Extend', description: 'Add one element, alternating the direction of the step.' },
    { id: 'done', label: 'Complete', description: 'Add every up and down count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, l and r (JSON), for example {"n":3,"l":1,"r":3}',
  url: 'https://leetcode.com/problems/number-of-zigzag-arrays-i/',
  complexity: 'O(n * (r - l)) time and O(r - l) space with prefix sums. The visualization caps n and r at 12.',
  question: "Count zigzag arrays of a given length with values in a range.",
  approaches: [
    { name: "Prefix sums over values", intuition: "Extend the array one position at a time, using prefix sums over the values in the range.", time: "O(n * (r - l))", space: "O(r - l)" },
  ],
  examples: [
    { label: 'Five nodes, middle window', input: '{"n":5,"l":2,"r":4}' },
    { label: 'Three nodes, widest window', input: '{"n":3,"l":1,"r":3}' },
    { label: 'Smallest range', input: '{"n":3,"l":1,"r":2}' },
    { label: 'Adjacent bounds', input: '{"n":4,"l":2,"r":3}' },
    { label: 'Full range', input: '{"n":12,"l":1,"r":12}' },
    { label: 'Long run: n 12', input: '{"n":12,"l":6,"r":11}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label={`Ways ending at each value (up / down), length ${step.length}`} length={step.values.length}
      valueAt={index => `${step.up[index]} / ${step.down[index]}`} active={-1}
      indexOffset={step.values[0]} />
    <output aria-label="Total">{step.total === null ? `Arrays of length ${step.length} counted` : `Zigzag arrays: ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>A zigzag array alternates strict up and down steps and never repeats a value next to itself.</p>
    <p>Track the last value and whether the last step went up or down. A new up step needs the previous step to be down, which is a prefix sum over smaller values.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ZigZagArraysI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
