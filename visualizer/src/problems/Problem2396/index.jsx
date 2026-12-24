import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bases', description: 'Bases run from 2 to n minus 2.' },
    { id: 'base', label: 'Base', description: 'Convert n into this base.' },
    { id: 'pass', label: 'Palindrome', description: 'The digits read the same both ways.' },
    { id: 'fail', label: 'Not palindrome', description: 'One base breaks the pattern.' },
    { id: 'done', label: 'Result', description: 'Report the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (4 to 2000 in this visualization)',
  url: 'https://leetcode.com/problems/strictly-palindromic-number/',
  complexity: 'O(n^2 log n) time in the worst case, but the first failing base usually ends the check at once.',
  question: "Decide whether a number is strictly palindromic, meaning it is a palindrome in every base from two to n minus two.",
  approaches: [
    { name: "Check each base", intuition: "Convert the number to each base and stop at the first base where it is not a palindrome.", time: "O(n^2 log n)", space: "O(log n)" },
  ],
  examples: [
    { label: 'Six', input: '{"n":6}' },
    { label: 'Twelve', input: '{"n":12}' },
    { label: 'Smallest n', input: '{"n":4}' },
    { label: 'Odd n', input: '{"n":5}' },
    { label: 'Largest allowed n', input: '{"n":2000}' },
    { label: 'Long run: n = 1999', input: '{"n":1999}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label={`Digits of ${run.input.n} in base ${step.base ?? '-'} (least significant first)`} length={step.digits.length}
      valueAt={i => step.digits[i]} active={step.mismatch >= 0 ? step.mismatch : -1}
      roleAt={i => (step.mismatch >= 0 && (i === step.mismatch || i === step.digits.length - 1 - step.mismatch) ? 'compare' : '')} />
    <output aria-label="Current base">{`base ${step.base ?? '-'}, ${step.result === null ? 'checking' : step.result ? 'strictly palindromic' : 'not strictly palindromic'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function StrictlyPalindromicNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>n written in base n minus 2 is “12”, so the test can never pass for every base. The loop still shows the first base that breaks the pattern.</p>
    <p>Each base is tested by converting n to digits and comparing the outer pairs, moving inward.</p>
  </>} />
}
