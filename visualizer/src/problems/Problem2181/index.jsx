import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import ListMergeView from './ListMergeView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2181',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'List values as JSON, starting and ending with 0, e.g. [0,3,1,0,4,5,2,0]',
  url: 'https://leetcode.com/problems/merge-nodes-in-between-zeros/',
  complexity: 'O(n) time and O(n) space for the merged list. The visualization caps the list at 14 values, each from 0 to 9.',
  question: "Merge the nodes between each pair of zero nodes in a linked list into one node holding their sum.",
  approaches: [
    { name: "Accumulate until the next zero", intuition: "Walk the list and add each value into a running total that becomes a new node at each zero.", time: "O(n)", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Two runs', input: '[0,2,6,0,1,3,0]' },
    { label: 'Three runs', input: '[0,5,0,4,0,2,2,0]' },
    { label: 'Single value run', input: '[0,7,0]' },
    { label: 'Single run', input: '[0,5,0]' },
    { label: 'Equal runs', input: '[0,2,0,2,0]' },
    { label: 'Largest list, one long run', input: '[0,9,9,9,9,9,9,9,9,9,9,9,9,0]' },
    { label: 'Long run: 14 nodes', input: '[0,9,5,0,7,0,9,2,6,0,9,8,9,0]' },
  ],
}

const renderVisual = ({ run, step }) => <ListMergeView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2181Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Positive values are summed between zeros, and each zero commits the running total as one output node.</p>}
    />
  )
}
