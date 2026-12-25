import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Start with no rows.' },
    { id: 'place', label: 'Place value', description: 'Put this value in the row given by its occurrence number.' },
    { id: 'open', label: 'Open row', description: 'This occurrence needs a row that does not exist yet.' },
    { id: 'done', label: 'Complete', description: 'Report the rows.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integers 1 to 8 as a JSON array',
  url: 'https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/',
  complexity: 'O(n) time and O(n) space.',
  question: "Given an integer array, split it into rows so that each row contains distinct values, using the fewest rows.",
  approaches: [
    { name: "Frequency layers", intuition: "Each value is placed in the next row where it is not yet used, so the number of rows equals the maximum frequency.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Eight values with repeats', input: '[6,1,8,8,3,1,6,2]' },
    { label: 'Three equal values', input: '[5,5,5]' },
    { label: 'Single value', input: '[1]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Sixteen values at the limits', input: '[8,1,8,1,8,1,8,1,8,1,8,1,8,1,8,1]' },
    { label: 'Long run: sixteen values', input: '[2,5,4,7,6,1,8,3,2,5,4,7,6,1,8,3]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.length} valueAt={i => run.input[i]} active={step.index ?? -1} roleAt={i => (i < (step.index ?? -1) ? 'placed' : '')} />
    <ol aria-label="Rows" className="algorithm-rows">
      {step.rows.map((row, r) => <li key={r} aria-current={r === step.row ? 'step' : undefined}>
        <strong>Row {r}:</strong> {row.length ? row.join(', ') : '(empty)'}
      </li>)}
    </ol>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DistinctRows() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two copies of the same value cannot share a row, so the k-th copy of a value must go to row k.</p>
    <p>Each row then holds each value at most once, and the number of rows equals the largest number of copies.</p>
  </>} />
}
