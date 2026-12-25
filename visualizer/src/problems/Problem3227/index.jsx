import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing scanned yet.' },
    { id: 'scan', label: 'Scan', description: 'Check each letter for a vowel.' },
    { id: 'vowel', label: 'Vowel found', description: 'The first vowel settles the game in Alice’s favor.' },
    { id: 'done', label: 'Complete', description: 'Report the winner.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters), for example {"s":"leetcoder"}',
  url: 'https://leetcode.com/problems/vowels-game-in-a-string/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Decide the winner of a game on a string where a move removes a substring with an odd number of vowels, or a run of vowels.",
  approaches: [
    { name: "Parity of vowel count", intuition: "An odd vowel count wins at once, and an even positive count is answered by a symmetric move, so only the parity matters.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"leetcoder"}' },
    { label: 'Example 2', input: '{"s":"bbcd"}' },
    { label: 'One letter', input: '{"s":"a"}' },
    { label: 'Twelve repeats', input: '{"s":"zzzzzzzzzzzz"}' },
    { label: 'Two letter pattern', input: '{"s":"abababababab"}' },
    { label: 'Long run: 12 letters', input: '{"s":"kuihvyqcupdh"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index} roleAt={i => (i === step.index && step.phase === 'vowel' ? 'vowel' : '')} />
    <output aria-label="Found">{step.found ? 'A vowel is present: Alice wins.' : 'No vowel found yet.'}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function VowelsGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>With an odd number of vowels, Alice removes the whole string and Bob has no move. With an even, positive number, Alice removes a single vowel substring and leaves Bob with a position that has the same winning pattern.</p>
    <p>Without any vowel, Alice has no move at all, so she loses.</p>
  </>} />
}
