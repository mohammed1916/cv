import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Count the letters and check the odd counts.' },
    { id: 'check', label: 'Try target half', description: 'Test the palindrome built from the target half.' },
    { id: 'found', label: 'Found', description: 'The smallest palindrome above target.' },
    { id: 'done', label: 'Complete', description: 'No palindromic permutation is above target.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s and target, for example {"s":"baba","target":"abba"}',
  url: 'https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/',
  complexity: 'O(n * 26) time for strings of length n. The visualization caps the strings at 8 letters.',
  question: "Build the smallest palindrome that is strictly greater than a target string, using only the letters available in the target.",
  approaches: [
    { name: "Half-string search", intuition: "Count letters, fix the first half of the palindrome, and try the closest larger arrangement of that half.", time: "O(n * 26)", space: "O(26)" },
    { name: "Next permutation on the half", intuition: "Advance the half-string to its next arrangement and mirror it to form the palindrome.", time: "O(n) per step", space: "O(n)" },
  ],
  examples: [
    { label: 'Adjacent pairs swapped', input: '{"s":"pqrs","target":"qpsr"}' },
    { label: 'Repeated letters to target', input: '{"s":"aaa","target":"zzz"}' },
    { label: 'Single letter', input: '{"s":"a","target":"a"}' },
    { label: 'Two letters swapped', input: '{"s":"ab","target":"ba"}' },
    { label: 'Longest allowed', input: '{"s":"abcdefgh","target":"hgfedcba"}' },
    { label: 'Long run: 8 letters', input: '{"s":"bcbaccab","target":"accccaac"}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Target letters" length={run.input.target.length} valueAt={i => run.input.target[i]}
      active={(step.half || '').length} roleAt={i => i < (step.half || '').length ? 'chosen half' : ''} />
    <output aria-label="Half">{`Half letters: ${step.half || '(none)'}`}</output>
    <output aria-label="Candidate">{`Candidate palindrome: ${step.candidate || '(none)'}. Target: ${run.input.target}`}</output>
  </>

const renderReasoning = () => <>
    <p>A palindrome is fixed by its first half, so only the first half needs to be chosen and the rest is a mirror image.</p>
    <p>If the target's first half is itself usable, that palindrome may or may not beat the target. Otherwise the smallest larger half gives the answer.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SmallestPalindromeAboveTarget() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
