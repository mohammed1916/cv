import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no best difference.' },
    { id: 'pair', label: 'Digit pair', description: 'Search substrings where a has an odd count and b an even, nonzero count.' },
    { id: 'done', label: 'Complete', description: 'Report the largest difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with s (digits 0 to 4) and k, for example {"s": "1122211", "k": 3}',
  url: 'https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/',
  complexity: 'O(25 * n) time with prefix counts. The visualization caps s at 16 digits.',
  question: "Find the largest difference between two letter counts in a substring, subject to parity and length rules.",
  approaches: [
    { name: "Prefix counts", intuition: "Use prefix counts of each letter pair so each window's parity and difference are read in constant time.", time: "O(25 n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Repeating 1 and 2, k two', input: '{"s":"12122","k":2}' },
    { label: 'Seven digits, k three', input: '{"s":"4031204","k":3}' },
    { label: 'Own: eight digits, k 3', input: '{"s":"01234123","k":3}' },
    { label: 'Smallest string', input: '{"s":"001","k":2}' },
    { label: 'Equal pairs tie', input: '{"s":"1122","k":2}' },
    { label: 'Longest string, one window', input: '{"s":"0123401234012340","k":1}' },
    { label: 'Long run: 16 digits', input: '{"s":"0334241402340311","k":8}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits" length={run.input.s.length} valueAt={index => run.input.s[index]} active={-1} />
    <output aria-label="Pair and best">{`Pair ${step.pair}, best so far ${step.best ?? 'none'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EvenOddFrequency() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>For a substring, the difference is count(a) minus count(b). Prefix counts turn every substring into a difference of two prefixes.</p>
    <p>Parities of the two prefixes decide whether the substring has an odd a and an even b, and the b count must be nonzero.</p>
  </>} />
}
