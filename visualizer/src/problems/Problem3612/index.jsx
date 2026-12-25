import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty string.' },
    { id: 'add', label: 'Letter', description: 'Append the letter.' },
    { id: 'remove', label: 'Star', description: 'Remove the last character if there is one.' },
    { id: 'copy', label: 'Hash', description: 'Append a copy of the string to itself.' },
    { id: 'reverse', label: 'Percent', description: 'Reverse the string.' },
    { id: 'done', label: 'Complete', description: 'Report the processed string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (letters, *, # and %)',
  url: 'https://leetcode.com/problems/process-string-with-special-operations-i/',
  complexity: 'O(length) per operation. The visualization caps the final string at 5000 characters.',
  question: "Apply a string of special operations (letter, star, hash, percent) to build a final string.",
  approaches: [
    { name: "Simulate with a buffer", intuition: "Keep a growing buffer and apply each operation in order, including reversal and deletion.", time: "O(length)", space: "O(length)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"a#b%*"}' },
    { label: 'Example 2', input: '{"s":"z*#"}' },
    { label: 'Single letter', input: '{"s":"q"}' },
    { label: 'Delete on empty', input: '{"s":"*"}' },
    { label: 'Doubling near the cap', input: '{"s":"ab###########cdefghijklmnop"}' },
    { label: 'Long run: 30 symbols', input: '{"s":"cbmmh%dbidplnnusvxjklpmvxox#oa"}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ step }) => <>
  <IndexedSequence label="Current string" length={step.text.length} valueAt={i => step.text[i]} active={step.index} />
  <output aria-label="Current string text">{`Current: ${step.text || '(empty)'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function SpecialOperationsI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each character of s is one operation applied to the result so far, in order.</p>
  </>} />
}
