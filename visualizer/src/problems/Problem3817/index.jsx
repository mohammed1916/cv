import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DigitWindowView from './DigitWindowView'
import { buildTrace, parseInput, code, python } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Check every index in turn.' },
    { id: 'check', label: 'Compare', description: 'Compare the digits ending at i with i written out.' },
    { id: 'match', label: 'Good', description: 'The digits match, so i is recorded.' },
    { id: 'done', label: 'Result', description: 'Report the good indices.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (digits, up to 30)',
  url: 'https://leetcode.com/problems/good-indices-in-a-digit-string/',
  complexity: 'O(n * L) time for a string of length n, where L is the digit count of the largest index. The visualization caps s at 30 digits.',
  question: "Find the indices whose decimal digits appear exactly at that position in a digit string.",
  approaches: [
    { name: "Write and compare each index", intuition: "Write each index in decimal and check whether those digits end at its position.", time: "O(n * L)", space: "O(L)" },
  ],
  examples: [
    { label: 'Zero and one', input: '{"s":"0110"}' },
    { label: 'Two digit index', input: '{"s":"01234567810"}' },
    { label: 'One digit', input: '{"s":"0"}' },
    { label: 'Equal digits', input: '{"s":"0000"}' },
    { label: 'Thirty digits', input: '{"s":"987654321098765432109876543210"}' },
    { label: 'Long run: 30 digits', input: '{"s":"707893226806538212426395264285"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <><IndexedSequence label="digits" length={run.input.s.length} valueAt={i => run.input.s[i]} roleAt={i => i === step.index ? 'r' : step.start >= 0 && i === step.start ? 'l' : ''} /><DigitWindowView run={run} step={step} /></>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GoodIndicesInADigitString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p>Index i is checked by reading only the characters that would end at position i, with the same length as its decimal text.</p>
    {run ? <p>Final answer: {run.result.length ? run.result.join(', ') : 'no good indices'}.</p> : null}
  </>} />
}
