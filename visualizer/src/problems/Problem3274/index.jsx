import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'read', label: 'Read', description: 'Read the two square coordinates.' },
    { id: 'column', label: 'Column', description: 'Convert the letter to a column number.' },
    { id: 'row', label: 'Row', description: 'Read the row digit.' },
    { id: 'parity', label: 'Parity', description: 'Take column plus row modulo 2.' },
    { id: 'compare', label: 'Compare', description: 'Compare the two parities.' },
    { id: 'done', label: 'Result', description: 'Return whether the colors match.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'coordinate1 and coordinate2 (JSON object)',
  url: 'https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/',
  complexity: 'O(1) time and O(1) space.',
  question: "Decide whether two chessboard squares have the same color.",
  approaches: [
    { name: "Compare parities", intuition: "Add the column and row numbers of each square and check whether the two sums have the same parity.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"coordinate1": "e4", "coordinate2": "b7"}' },
    { label: 'Example 2', input: '{"coordinate1": "d5", "coordinate2": "g3"}' },
    { label: 'Same square', input: '{"coordinate1":"e4","coordinate2":"e4"}' },
    { label: 'Same colour corners', input: '{"coordinate1":"a1","coordinate2":"h8"}' },
    { label: 'Different colours on rank one', input: '{"coordinate1":"a1","coordinate2":"h1"}' },
  ],
}

const renderVisualStep = ({ step }) => (
        <>
          <IndexedSequence label="Squares" length={2} active={step.square} valueAt={i => step.squares[i]} />
          <p>Column: {step.column ?? '-'} · Row: {step.row ?? '-'} · Parity: {step.parity ?? '-'}</p>
          <output aria-label="Same color result">{step.result === null ? 'Pending' : step.result ? 'Same color' : 'Different colors'}</output>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SameColorVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  )
}
