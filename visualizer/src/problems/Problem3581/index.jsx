import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import LetterParityView from './LetterParityView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Parity', description: 'Every letter starts even.' },
    { id: 'digit', label: 'Digit', description: 'Spell the next digit.' },
    { id: 'letter', label: 'Letter', description: 'Flip the parity of one letter.' },
    { id: 'done', label: 'Result', description: 'Count the odd letters.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'A whole number written as digits (for example 4096)',
  url: 'https://leetcode.com/problems/count-odd-letters-from-number/',
  complexity: 'O(d) time for d digits, since each spelled word has at most five letters, and O(1) space for the 26 parities. The visualization accepts up to nine digits.',
  question: "Count how many of the English letter spellings of a string of digits have an odd count of letters overall.",
  approaches: [
    { name: "Parity per letter", intuition: "Track the parity of each letter across the spelled digit words and count the letters whose parity is odd.", time: "O(d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four digits', input: '4096' },
    { label: 'Mixed digits', input: '70271' },
    { label: 'Single digit', input: '7' },
    { label: 'Zero', input: '0' },
    { label: 'Equal digit pairs', input: '1122' },
    { label: 'Largest allowed number', input: '999999999' },
    { label: 'Long run: 9 digits', input: '110467191' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <LetterParityView run={run} step={step} />

export default function CountOddLettersFromNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={renderStateVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Flipping a parity twice cancels out, so one boolean per letter is enough to track odd totals.</p>
    </>} />
}
