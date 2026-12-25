import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Process towers from the highest limit down.' },
    { id: 'assign', label: 'Assign', description: 'Give this tower the largest unused height it can take.' },
    { id: 'fail', label: 'Fail', description: 'No unused height of at least 1 is available.' },
    { id: 'done', label: 'Complete', description: 'Report the total height, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of 1 to 8 height limits from 1 to 15 (JSON)',
  url: 'https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/',
  complexity: 'O(n log n) for the sort. The visualization caps input at 8 towers.',
  question: "Assign each tower a height at most its limit, with all heights distinct and as large as possible in total.",
  approaches: [
    { name: "Sort and cap from the top", intuition: "Sort the limits in decreasing order, and give each tower the largest unused height that is at most its limit.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five towers, mixed limits', input: '[9,2,7,12,5]' },
    { label: 'Descending limits', input: '[6,4,2,1]' },
    { label: 'Single tower', input: '[7]' },
    { label: 'Equal limits', input: '[3,3,3]' },
    { label: 'Largest limits, eight towers', input: '[15,15,15,15,15,15,15,15]' },
    { label: 'Long run: 8 towers', input: '[5,12,13,1,12,7,11,11]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Towers (limit to height)" length={run.input.length}
      valueAt={i => `${run.input[i]} to ${step.heights[i] ?? '-'}`}
      active={step.index} roleAt={i => (step.heights[i] !== null ? 'assigned' : '')} />
    <output aria-label="Total height">{`Total height so far: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function UniqueTowers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each tower takes the tallest height it can, but must stay below the tower assigned just before it, so all heights differ.</p>
    <p>Handling the highest limits first leaves the most room for the rest, and a height below 1 means no valid assignment exists.</p>
  </>} />
}
