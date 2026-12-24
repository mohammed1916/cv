import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'scan', label: 'Places', description: 'Read each decimal place from the ones up.' },
    { id: 'done', label: 'Result', description: 'Components from largest to smallest.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'One positive integer',
  url: 'https://leetcode.com/problems/compute-decimal-representation/',
  complexity: 'O(d) time where d is the number of decimal digits, so at most 10 steps here.',
  question: "Split a number into its decimal place components and return them.",
  approaches: [
    { name: "Digit by digit", intuition: "Repeatedly divide by ten and record each place value.", time: "O(d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Example', input: '4087' },
    { label: 'Two digits', input: '90' },
    { label: 'Smallest n', input: '1' },
    { label: 'Largest n', input: '1000000000' },
    { label: 'Power of ten', input: '100000' },
    { label: 'Long run: 9-digit n', input: '272685852' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="components so far" length={step.parts.length} valueAt={i => step.parts[i]} active={-1} roleAt={() => ''} />
    <output aria-label="Current place">{step.place === null ? `n = ${run.input.n}, components ${step.parts.join(', ')}` : `place ${step.place}: digit ${step.digit}${step.part === null ? ' (skipped)' : `, component ${step.part}`}`}</output>
  </>

const renderReasoning = () => <>
    <p>Write n in base ten. Each nonzero digit already carries its place value, so digit times that place is one component.</p>
    <p>Reading from the ones place upward and then reversing gives the descending order the answer needs.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ComputeDecimalRepresentation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
