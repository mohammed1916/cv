import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HexTableView from './HexTableView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1271',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Positive decimal number as a string (e.g. "257")',
  url: 'https://leetcode.com/problems/hexspeak/description/',
  complexity: 'O(log num) time and O(log num) space for the hex digits. The visualization caps the input at 15 decimal digits so the number stays exact; the draft does not state an exact official bound.',
  question: "Convert a decimal number to Hexspeak, where its hexadecimal form uses only O, I and letters A to F.",
  approaches: [
    { name: "Hex conversion and check", intuition: "Convert to hexadecimal, map 0 to O and 1 to I, and reject any other digit.", time: "O(log num)", space: "O(log num)" },
  ],
  examples: [
    { label: 'Hexspeak', input: '"4096"' },
    { label: 'Error', input: '"100"' },
    { label: 'Letters kept', input: '"171"' },
    { label: 'Single digit', input: '"1"' },
    { label: 'Repeated digits', input: '"1111111"' },
    { label: 'Largest length', input: '"999999999999999"' },
    { label: 'Long run: 15 digits', input: '"918273645546372"' },
  ],
}

export default function Problem1271Hexspeak() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <HexTableView run={run} step={step} />}
      renderReasoning={() => (
        <p>The hex digits come from repeated division by 16. Zero and one have speakable letters, and every other digit from 2 to 9 has none, so one such digit decides the answer is ERROR.</p>
      )}
    />
  )
}
