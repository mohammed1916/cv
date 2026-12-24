import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty string', description: 'There is one way to build the empty string.' },
    { id: 'length', label: 'Length', description: 'Add the ways from the lengths one zero block and one one block shorter.' },
    { id: 'done', label: 'Complete', description: 'Sum the ways for every length in the range.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with low, high, zero, and one (JSON)',
  url: 'https://leetcode.com/problems/count-ways-to-build-good-strings/',
  complexity: 'O(high) time and O(high) space. The visualization caps high at 14.',
  question: "Count strings whose length lies in a range and that can be built by appending blocks of zeros and ones of given lengths, modulo a prime.",
  approaches: [
    { name: "Dynamic programming over length", intuition: "The number of ways to reach length i is the sum of the ways to reach the lengths one block shorter.", time: "O(high)", space: "O(high)" },
  ],
  examples: [
    { label: 'Only the top length', input: '{"low":5,"high":5,"zero":3,"one":1}' },
    { label: 'Lengths 2 through 6', input: '{"low":2,"high":6,"zero":4,"one":1}' },
    { label: 'Single length', input: '{"low":1,"high":1,"zero":1,"one":1}' },
    { label: 'Equal limits', input: '{"low":2,"high":2,"zero":3,"one":3}' },
    { label: 'Largest range', input: '{"low":1,"high":14,"zero":6,"one":6}' },
    { label: 'Wide range of limits', input: '{"low":1,"high":13,"zero":4,"one":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Ways by length" length={run.input.high + 1} valueAt={i => step.ways[i]}
    active={step.length} roleAt={i => (i >= run.input.low && i <= run.input.high ? 'counted' : '')} />
  <output aria-label="Total">{step.phase === 'done' ? `Answer: ${run.result}` : `Length ${step.length} of ${run.input.high}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountGoodStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every good string is built by appending a block of zero zeros or a block of one ones, so each length is the sum of two shorter lengths.</p>
    <p>The answer adds up the counts for every length from low to high.</p>
  </>} />
}
