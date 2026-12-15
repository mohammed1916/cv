import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the count to zero.' },
    { id: 'scan', label: 'Scan', description: 'Compare each character with the letter.' },
    { id: 'done', label: 'Complete', description: 'Return the rounded-down percentage.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "s" (string) and "letter" (one lowercase letter), JSON',
  url: 'https://leetcode.com/problems/percentage-of-letter-in-string/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps s at 30 letters.',
  question: "Return the percentage of characters in a string that equal a given letter, rounded down.",
  approaches: [
    { name: "Count and divide", intuition: "Count the matching letters in one pass, then compute the floored percentage.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'First letter at start', input: '{"s":"bunnybird","letter":"b"}' },
    { label: 'Absent letter', input: '{"s":"zzzz","letter":"a"}' },
    { label: 'Single matching letter', input: '{"s":"a","letter":"a"}' },
    { label: 'Letter absent', input: '{"s":"abc","letter":"z"}' },
    { label: 'Thirty letters, letter repeats', input: '{"s":"abcdefghijklmnopqrstuvwxyzabcd","letter":"a"}' },
    { label: 'Long run: 30 letters', input: '{"s":"chaihjdeiiaigbehedhahjajjgdihd","letter":"c"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label='Characters of s' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PercentageOfLetterInString() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Counting matches and then multiplying by 100 before dividing keeps the arithmetic in whole numbers.</p>
    <p>Math.floor and integer division both round toward zero for these non-negative values.</p>
  </>} />
}
