import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'table', label: 'Table', description: 'Mark every palindromic substring.' },
    { id: 'end', label: 'Prefix', description: 'Start the best count for this prefix from the shorter prefix.' },
    { id: 'check', label: 'Check', description: 'Try a palindrome of length at least k ending here and add one to the best count before its start.' },
    { id: 'done', label: 'Complete', description: 'Report the best count for the whole string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a lowercase string s (up to 30 letters) and k, for example {"s":"abaccbdb","k":3}',
  url: 'https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/',
  complexity: 'O(n^2) time for the palindrome table and the prefix scan. The visualization caps s at 30 characters.',
  question: "Choose as many non-overlapping palindromic substrings of length at least k as possible.",
  approaches: [
    { name: "Palindrome table and greedy scan", intuition: "Mark every palindrome in a table, then scan left to right and take the earliest palindrome that ends each time.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"abaccbdb","k":3}' },
    { label: 'Single letters', input: '{"s":"ten","k":1}' },
    { label: 'Single letter', input: '{"s":"a","k":1}' },
    { label: 'Equal letters', input: '{"s":"aaaa","k":2}' },
    { label: 'Longest string', input: '{"s":"abcdefghijklmnopqrstuvwxyzabcd","k":15}' },
    { label: 'Long run: 30 letters', input: '{"s":"fggemlwgigccdonibcssxtizbcifmb","k":15}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Characters" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.start ?? step.end - 1}
    roleAt={index => (step.start !== null && step.start <= index && index < step.end ? 'candidate' : '')} />
  <output aria-label="Best counts">{`Best counts for prefixes 0 to ${step.end}: [${step.best.slice(0, step.end + 1).join(', ')}]`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumNonOverlappingPalindromes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The best count for each prefix either matches the prefix before it or ends with a new palindrome of length at least k that starts after an earlier best prefix.</p>
    <p>The palindrome table lets each candidate be tested in constant time, so the full scan stays quadratic.</p>
  </>} />
}
