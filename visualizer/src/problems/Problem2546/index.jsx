import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Compare', description: 'Compare s with target.' },
    { id: 'equal', label: 'Already equal', description: 'The strings match with no operation.' },
    { id: 'ones', label: 'Check ones', description: 'Check whether each string contains a 1.' },
    { id: 'done', label: 'Complete', description: 'Report whether the strings can be made equal.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and target, equal-length binary strings, e.g. {"s":"1010","target":"0110"}',
  url: 'https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the length at 12 characters.',
  question: "Decide whether one binary string can become another by applying the allowed bitwise operations.",
  approaches: [
    { name: "Check ones and equality", intuition: "Equal strings need no change, and otherwise the presence of a one decides the outcome.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: six bits', input: '{"s":"110010","target":"001101"}' },
    { label: 'Own: four bits', input: '{"s":"0101","target":"1100"}' },
    { label: 'Single bit', input: '{"s":"0","target":"1"}' },
    { label: 'Equal strings', input: '{"s":"0000","target":"0000"}' },
    { label: 'Twelve bits all flipped', input: '{"s":"111111111111","target":"000000000000"}' },
    { label: 'Long run: random 12 bits', input: '{"s":"001110010110","target":"111101110110"}' },
  ],
}

const renderVisualStep = ({ run }) => {
    const cells = str => [...str].map((ch, i) => <td key={i} data-role={ch === '1' ? 'one' : 'zero'}>{ch}</td>)
    return <table aria-label="Binary strings">
      <tbody>
        <tr><th scope="row">s</th>{cells(run.input.s)}</tr>
        <tr><th scope="row">target</th>{cells(run.input.target)}</tr>
      </tbody>
    </table>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MakeStringsEqual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>An operation sets s[i] to the OR of the pair, so any 1 keeps at least one 1 in the string. A string with no 1 never changes.</p>
    <p>Therefore the strings match when they are already equal, or when both contain a 1 and the other positions can be shaped freely.</p>
  </>} />
}
