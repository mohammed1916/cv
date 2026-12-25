import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No digit has been read.' },
    { id: 'top', label: 'New largest', description: 'The digit becomes the largest; the old largest moves to second.' },
    { id: 'second', label: 'New second', description: 'The digit becomes the second largest.' },
    { id: 'skip', label: 'No change', description: 'The digit does not beat either tracked digit.' },
    { id: 'done', label: 'Result', description: 'Multiply the two tracked digits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer n from 10 to 1000000000',
  url: 'https://leetcode.com/problems/maximum-product-of-two-digits/',
  complexity: 'O(d) time and O(1) space for d digits.',
  question: "Find the largest product of two digits from a number.",
  approaches: [
    { name: "Top two digits", intuition: "Find the two largest digits and multiply them.", time: "O(d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '31' },
    { label: 'Example 2', input: '22' },
    { label: 'Example 3', input: '1020' },
    { label: 'Smallest allowed value', input: '10' },
    { label: 'Round number', input: '100' },
    { label: 'Largest allowed value', input: '1000000000' },
    { label: 'Long run: large prime n', input: '999999937' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits of n" length={String(run.input).length} valueAt={index => String(run.input)[index]}
      active={step.index} roleAt={index => { const d = Number(String(run.input)[index]); return d === step.first ? 'largest so far' : d === step.second ? 'second so far' : '' }} />
    <output aria-label="Tracked digits">{`largest ${step.first}, second ${step.second}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumProductOfTwoDigits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The best product uses the two largest digits in different positions. Tracking those two values while reading the digits once gives the answer without sorting.</p>
    <p>A digit that is not above the second largest cannot change the product, so it is skipped.</p>
  </>} />
}
