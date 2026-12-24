import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'x and the digit sum start at zero.' },
    { id: 'scan', label: 'Digit', description: 'Read the next digit of n.' },
    { id: 'append', label: 'Append', description: 'A nonzero digit extends x.' },
    { id: 'sum', label: 'Sum', description: 'Every digit adds to the total.' },
    { id: 'done', label: 'Result', description: 'Multiply x by the digit sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (integer from 0 to 10^9)',
  url: 'https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/',
  complexity: 'O(d) time for d decimal digits.',
  question: "Build a number from the nonzero digits of n in order, then multiply it by the digit sum of n.",
  approaches: [
    { name: "Single digit scan", intuition: "Append each nonzero digit to the result while summing all digits.", time: "O(d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Example', input: '{"n":10203}' },
    { label: 'Trailing zeros', input: '{"n":1000}' },
    { label: "Zero", input: "{\"n\":0}" },
    { label: "One", input: "{\"n\":1}" },
    { label: "Largest n", input: "{\"n\":1000000000}" },
    { label: "Long run: 9-digit n", input: "{\"n\":111592046}" },
  ],
}

const digitsOf = run => String(run.input.n).split('')

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="digits of n" length={digitsOf(run).length} valueAt={i => digitsOf(run)[i]} active={step.at} />
    <output aria-label="Accumulators">{`x = ${step.x}, digit sum = ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>Concatenating a nonzero digit d onto x is the same as x * 10 + d, so x is built left to right.</p>
    <p>Zeros add nothing to the digit sum but are not appended to x.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ConcatenateNonZeroDigitsI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
