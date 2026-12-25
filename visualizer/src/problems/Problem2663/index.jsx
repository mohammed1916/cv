import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read the beautiful string s.' },
    { id: 'scan', label: 'Scan position', description: 'Look for a raise at the current position, from right to left.' },
    { id: 'place', label: 'Raise', description: 'Raise one letter so it avoids the two letters before it.' },
    { id: 'fill', label: 'Fill', description: 'Fill the later positions with the smallest safe letters.' },
    { id: 'done', label: 'Complete', description: 'Report the result, or an empty string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (a beautiful string) and k (4 to 26)',
  url: 'https://leetcode.doocs.org/en/lc/2663/',
  complexity: 'O(n * k) time in this build, O(n) extra space.',
  question: "Given a string and a bound, find the lexicographically smallest beautiful string of the same length that is greater than the input.",
  approaches: [
    { name: "Greedy from the right", intuition: "Increment the rightmost position that can change without repetition, and fill the rest with the smallest valid letters.", time: "O(n * k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four letters, no palindromes', input: '{"s":"abcdbca","k":4}' },
    { label: 'Reverse alphabet, k six', input: '{"s":"fedcba","k":6}' },
    { label: 'Single letter', input: '{"s":"a","k":4}' },
    { label: 'Two different letters', input: '{"s":"ab","k":4}' },
    { label: 'Largest k and 40 letters', input: '{"s":"abcdefghijklmnopqrstuvwxyzabcdefghijklmn","k":26}' },
    { label: 'Long run: 40 letters, k = 10', input: '{"s":"gaecbdjhacigbidbidcgfidgfcbidgfhedjghjei","k":10}' },
  ],
}

const renderVisual = ({ step }) => (<>
    <IndexedSequence label="Letters of the current string" length={step.text.length} valueAt={i => step.text[i]} active={step.index} />
    <output aria-label="Current string">{`String: ${step.text || '(empty)'}${step.index >= 0 ? `, position ${step.index}` : ''}`}</output>
  </>)

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SmallestBeautiful() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A palindrome of length 2 or 3 is the only kind to avoid locally, so each letter just needs to differ from the two before it.</p>
    <p>Raising the rightmost possible position gives the smallest string above s, and filling the rest with the smallest safe letters finishes it.</p>
  </>} />
}
