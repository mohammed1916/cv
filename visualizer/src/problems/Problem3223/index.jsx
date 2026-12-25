import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how often each character appears.' },
    { id: 'odd', label: 'Odd count', description: 'An odd count leaves one character.' },
    { id: 'even', label: 'Even count', description: 'An even count leaves two characters.' },
    { id: 'done', label: 'Complete', description: 'Report the total length left.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase string as a JSON string',
  url: 'https://leetcode.com/problems/minimum-length-of-string-after-operations/',
  complexity: 'O(n) time and O(26) space.',
  question: "Find the minimum length of a string after repeatedly removing a character and its nearest equal neighbours on each side.",
  approaches: [
    { name: "Parity of letter counts", intuition: "Each operation removes two copies of a letter, so odd counts leave one copy and even counts leave two.", time: "O(n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Nine letters, mixed', input: '"qwqwertyu"' },
    { label: 'Two letters, distinct', input: '"xz"' },
    { label: 'One letter', input: '"a"' },
    { label: 'Twenty repeats', input: '"aaaaaaaaaaaaaaaaaaaa"' },
    { label: 'Alternating pair', input: '"abababababababababab"' },
    { label: 'Long run: 20 letters', input: '"shwpwihuzcpjslyytdrj"' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.length} valueAt={i => run.input[i]} roleAt={i => (run.input[i] === step.letter ? 'counted' : '')} />
    <output aria-label="Length so far">{`Length so far: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumLengthAfterOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An operation keeps the chosen character and removes its nearest neighbours of the same letter on each side, so it removes two copies at a time.</p>
    <p>Repeating it leaves one copy of an odd-count letter and two copies of an even-count letter, which is the smallest reachable.</p>
  </>} />
}
