import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DecompView from './DecompView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1933',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Digit string (e.g. 11122)',
  url: 'https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/',
  complexity: 'O(n) time and O(n) space with a fixed two-column reach table. The visualization caps the string at 20 digits;',
  question: "Decide whether a digit string splits into substrings of equal digits where exactly one substring has length two and the rest have length three.",
  approaches: [
    { name: "Run scanning", intuition: "Scan maximal runs of equal digits and check that each run length can be covered by three-length pieces with one two-length piece.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Decomposable', input: '77788' },
    { label: 'Two 2-blocks', input: '2222' },
    { label: 'No 2-block', input: '111222333' },
    { label: 'Single digit', input: '5' },
    { label: 'Repeated digits', input: '1111' },
    { label: 'Long run: 20 digits', input: '17377639759191912735' },
  ],
}

const renderVisualStep = ({ run, step }) => <DecompView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1933Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
