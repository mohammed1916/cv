import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty result.' },
    { id: 'read', label: 'Read', description: 'Take the character k places ahead, wrapping around.' },
    { id: 'done', label: 'Complete', description: 'Report the encrypted string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (1 to 12 lowercase letters) and k (1 to 20)',
  url: 'https://leetcode.com/problems/find-the-encrypted-string/',
  complexity: 'O(n) time for a string of length n. The visualization caps s at 12 characters.',
  question: "Encrypt a string by shifting each character to the one k positions ahead in a cyclic order.",
  approaches: [
    { name: "Read the cyclic shift", intuition: "Each output position reads the original string at position i plus k modulo n, so a single pass is enough.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Seven letters, k two', input: '{"s":"qwertyu","k":2}' },
    { label: 'Repeats', input: '{"s":"aaa","k":1}' },
    { label: 'One letter', input: '{"s":"a","k":1}' },
    { label: 'Repeated letter at the limit', input: '{"s":"zzzzzzzzzzzz","k":20}' },
    { label: 'Distinct letters', input: '{"s":"abcdefghijkl","k":5}' },
    { label: 'Long run: 12 letters', input: '{"s":"kllxsibaosyx","k":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Source string s" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.source} />
    <output aria-label="Result">{`Encrypted so far: ${step.result || '(empty)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EncryptedString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Position i reads position (i + k) modulo n, so the string is read as a cyclic shift.</p>
    <p>Each output character depends only on the original string, so one pass is enough.</p>
  </>} />
}
