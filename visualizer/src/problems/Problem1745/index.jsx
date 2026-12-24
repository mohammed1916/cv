import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'table', label: 'Table', description: 'Mark every palindromic substring using the ends and the inside.' },
    { id: 'cut', label: 'Cuts', description: 'Try a first cut and a second cut and check the three pieces.' },
    { id: 'done', label: 'Complete', description: 'Report whether a split into three palindromes was found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a lowercase string s of 3 to 30 letters, for example {"s":"abcbdd"}',
  url: 'https://leetcode.com/problems/palindrome-partitioning-iv/',
  complexity: 'O(n^2) time for the table and the cut pairs. The visualization caps s at 30 characters.',
  question: "Decide whether a string can be cut into three palindromic pieces.",
  approaches: [
    { name: "Palindrome table then cut pairs", intuition: "Precompute a palindrome table, then test each pair of cut points.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"abcbdd"}' },
    { label: 'No split', input: '{"s":"leetcode"}' },
  { label: 'Shortest allowed string', input: "{\"s\":\"aaa\"}" },
  { label: 'Equal letters throughout', input: "{\"s\":\"aaaaaa\"}" },
  { label: 'Thirty letters, every letter once', input: "{\"s\":\"abcdefghijklmnopqrstuvwxyzabcd\"}" },
  { label: 'Long run: 30 letters', input: "{\"s\":\"cccbbbaabccbbcbabbacbacbcaabcc\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Characters" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.b ?? -1}
      roleAt={index => {
        if (step.a === null) return ''
        // l and r bound the middle piece, the one whose palindrome check changes as the second cut moves.
        if (index === step.a) return 'l'
        if (index === step.b - 1) return 'r'
        if (index < step.a) return 'first'
        if (index < step.b) return 'second'
        return 'third'
      }} />
    <output aria-label="Cuts">{step.a === null ? 'No cuts tried yet' : `Cuts at ${step.a} and ${step.b}: ${step.found ? 'three palindromes' : 'not three palindromes'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PalindromePartitioningIV() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A palindrome table answers, in constant time, whether any substring reads the same both ways.</p>
    <p>Two cuts split the string into three pieces. The answer is yes when some pair of cuts gives three palindromes.</p>
  </>} />
}
