import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'Begin with an empty stack of letters.' },
    { id: 'push', label: 'Keep letter', description: 'A letter goes on the stack.' },
    { id: 'pop', label: 'Digit', description: 'A digit removes the letter on top of the stack.' },
    { id: 'done', label: 'Complete', description: 'Report the letters left on the stack.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'A JSON string of letters and digits, for example "ab12c"',
  url: 'https://leetcode.com/problems/clear-digits/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 40 characters.',
  question: "Remove each digit together with the closest letter to its left, and return the remaining letters.",
  approaches: [
    { name: "Stack of surviving letters", intuition: "Push letters as they are read, and let each digit pop the top letter once.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'One digit between letters', input: '"xy9z"' },
    { label: 'Mixed', input: '"ab12c"' },
    { label: "Single letter", input: "\"a\"" },
    { label: "Digit removes the last letter", input: "\"ab1\"" },
    { label: "Long run: letters then digits", input: "\"abcdefghijklmnopqrstuvwxyz0123456789\"" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Stack of letters" length={step.stack.length} valueAt={index => step.stack[index]} active={step.stack.length - 1} />
    <output aria-label="Reading">{step.pos >= 0 && step.pos < run.input.length ? `Reading ${run.input[step.pos]} at position ${step.pos}` : step.phase === 'done' ? 'Finished reading' : 'Not started'}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ClearDigits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The closest letter to the left of a digit is the most recent letter still standing, which is the top of a stack.</p>
    <p>Letters are pushed as they are read. A digit pops once and is never kept, so the stack always holds exactly the surviving letters.</p>
  </>} />
}
