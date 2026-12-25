import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import PieceTrieView from './PieceTrieView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3597',
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters)',
  url: 'https://leetcode.com/problems/partition-string/',
  complexity: 'O(n) time with the trie, since each character is one step along an edge, and O(n) space for the pieces. The official length reaches 100000; the visualization caps s at 40 characters.',
  question: "Split a string into pieces so that no piece equals an earlier piece, and report the pieces in order.",
  approaches: [
    { name: "Trie of seen pieces", intuition: "Walk a trie of earlier pieces and cut as soon as the current piece is new.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Pieces share prefixes', input: '{"s":"xyxzxxyy"}' },
    { label: 'Unfinished tail', input: '{"s":"qpqpq"}' },
    { label: 'One letter repeated', input: '{"s":"mmmmmm"}' },
    { label: 'Single character', input: '{"s":"k"}' },
    { label: 'Two letters', input: '{"s":"ba"}' },
    { label: 'Alternating pair', input: '{"s":"abab"}' },
    { label: 'Longest allowed string', input: '{"s":"abcdabcdabcdabcdabcdabcdabcdabcdabcdabcd"}' },
    { label: 'Long run: 40 letters', input: '{"s":"olqnhxczsupjuoldshfqjkgsfqqrcqxdwvayegbk"}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <PieceTrieView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function PartitionString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>A piece is cut the moment it stops matching what has been kept. Until then, the growing piece is itself a kept piece, so each new piece is an earlier piece plus exactly one character.</p>
    <p>That is why a trie fits: testing "was this seen?" is one edge step from where the walk already stands, with no need to rehash the growing string. A set of strings gives the same answer but rereads each piece.</p>
    <p>If the string runs out while the piece still matches something kept, that tail never became unique and is not part of the answer.</p>
  </>} />
}
