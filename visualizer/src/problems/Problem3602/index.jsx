import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Powers', description: 'Compute n squared and n cubed.' },
    { id: 'hex', label: 'Hexadecimal', description: 'Write n squared in base 16.' },
    { id: 'base36', label: 'Base 36', description: 'Write n cubed in base 36.' },
    { id: 'done', label: 'Complete', description: 'Join the two strings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n from 1 to 1000, for example {"n":13}',
  url: 'https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/',
  complexity: 'O(log n) digits for each conversion.',
  question: "Concatenate the hexadecimal form of n squared with the base-36 form of n cubed.",
  approaches: [
    { name: "Convert each part", intuition: "Convert n squared to base 16 and n cubed to base 36, then concatenate the two strings.", time: "O(log n)", space: "O(log n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":13}' },
    { label: 'Example 2', input: '{"n":1}' },
    { label: 'Small even value', input: '{"n":2}' },
    { label: 'Power of two', input: '{"n":64}' },
    { label: 'Long run: n = 999', input: '{"n":999}' },
    { label: 'Largest allowed n', input: '{"n":1000}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ step }) => <>
  <IndexedSequence label="Output characters" length={step.text.length} valueAt={index => step.text[index]} active={step.text.length - 1} />
  <output aria-label="Output">{`Output so far: ${step.text || '(empty)'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function HexConversion() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Repeated division by the base gives the digits from the last one up, so they are reversed before joining.</p>
    <p>Hexadecimal uses digits 0 to 9 and letters A to F. Base 36 extends that with letters G to Z.</p>
  </>} />
}
