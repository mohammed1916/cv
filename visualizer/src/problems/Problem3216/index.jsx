import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Scan adjacent pairs from the left.' },
    { id: 'scan', label: 'Scan', description: 'This pair is in order or has mixed parity.' },
    { id: 'swap', label: 'Swap', description: 'This pair has equal parity and is out of order.' },
    { id: 'done', label: 'Complete', description: 'Report the resulting string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digit string of 1 to 20 digits (JSON string)',
  url: 'https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/',
  complexity: 'O(n) time and O(n) space for the output. The visualization caps input at 20 digits.',
  question: "Find the lexicographically smallest string reachable by at most one swap of two digits with the same parity.",
  approaches: [
    { name: "Swap the leftmost useful pair", intuition: "A swap helps only when the left digit is larger, and the leftmost such pair decides the result.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five digits', input: '"70814"' },
    { label: 'Four digits with zeros', input: '"1009"' },
    { label: 'One digit', input: '"7"' },
    { label: 'All zeros', input: '"0000"' },
    { label: 'Twenty nines', input: '"99999999999999999999"' },
    { label: 'Long run: 20 digits', input: '"46191269297297113651"' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Digits" length={step.text.length} valueAt={i => step.text[i]}
      active={step.index} roleAt={i => (step.index >= 0 && (i === step.index || i === step.index + 1) ? 'pair' : '')} />
    <output aria-label="Current string">{`String: ${step.text}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestAfterSwap() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A swap is allowed only between two digits of the same parity, and it helps only when the left digit is larger.</p>
    <p>The leftmost such pair decides the result, because lowering an earlier digit outweighs any later change.</p>
  </>} />
}
