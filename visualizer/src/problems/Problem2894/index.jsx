import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Find the sum of every number from 1 to n.' },
    { id: 'count', label: 'Multiples', description: 'Find how many multiples of m there are, and their sum.' },
    { id: 'done', label: 'Complete', description: 'Subtract twice the multiples from the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n and m, each from 1 to 1000, for example {"n":10,"m":3}',
  url: 'https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/',
  complexity: 'O(1) time with the closed form. The visualization shows up to 1000 numbers.',
  question: "Compute the difference between the sum of numbers from 1 to n that are not divisible by m and the sum of those that are.",
  approaches: [
    { name: "Closed-form sums", intuition: "The total of 1 to n minus twice the sum of multiples of m gives the answer, and multiples of m have a formula.", time: "O(1)", space: "O(1)" },
    { name: "Loop over numbers", intuition: "Check each number from 1 to n and accumulate the two sums.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Thirteen by five', input: '{"n":13,"m":5}' },
    { label: 'No multiples', input: '{"n":5,"m":6}' },
    { label: "Single number", input: "{\"n\":1,\"m\":1}" },
    { label: "Divisor equals n", input: "{\"n\":5,\"m\":5}" },
    { label: "Largest n and m", input: "{\"n\":1000,\"m\":1000}" },
    { label: "Long run: n = 1000", input: "{\"n\":1000,\"m\":7}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers from 1 to n" length={run.input.n} valueAt={index => index + 1} roleAt={index => ((index + 1) % run.input.m === 0 ? 'multiple' : 'kept')} active={-1} />
    <output aria-label="Multiples">{`Multiples of ${run.input.m} so far: ${step.k}, sum ${step.multiples}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function DivisibleDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Let total be the sum of 1 to n. The non-divisible sum is total minus the divisible sum, so the difference is total minus twice the divisible sum.</p>
    <p>The multiples of m are m, 2m, up to k times m, where k is n divided by m, so their sum is m times k times k plus one over two.</p>
  </>} />
}
