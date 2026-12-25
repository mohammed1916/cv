import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The empty prefix has one arrangement.' },
    { id: 'position', label: 'Add position', description: 'Each new position adds 0 up to i inversions.' },
    { id: 'done', label: 'Complete', description: 'Sum the arrangements that survived.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": 2-7, "requirements": [[end, count], ...]}',
  url: 'https://leetcode.com/problems/count-the-number-of-inversions/',
  complexity: 'O(n^3) time for this table-based DP with n up to 7 in the visualization; the prefix-sum version is O(n^2 * max inversions).',
  question: "Count the permutations of a given length that satisfy a set of inversion-count requirements at prefix positions.",
  approaches: [
    { name: "Table over inversions per position", intuition: "Each new value adds exactly k inversions for k from zero to its position, and prefix requirements filter the table.", time: "O(n^3)", space: "O(n * max inversions)" },
  ],
  examples: [
    { label: 'Five elements, one end', input: '{"n":5,"requirements":[[4,2]]}' },
    { label: 'Six elements, two ends', input: '{"n":6,"requirements":[[5,4],[2,1]]}' },
    { label: 'Smallest array', input: '{"n":2,"requirements":[[0,0]]}' },
    { label: 'Largest array with a full requirement', input: '{"n":7,"requirements":[[6,21]]}' },
    { label: 'Zero counts on every end', input: '{"n":5,"requirements":[[1,0],[2,0],[3,0],[4,0]]}' },
    { label: 'Long run: n 7 with five requirements', input: '{"n":7,"requirements":[[2,0],[3,3],[4,7],[3,6],[2,3]]}' },
  ],
}

const renderVisualStep = ({ step }) => {
    const cols = Math.max(1, step.row.length)
    return <>
      <p>{step.message}</p>
      <table aria-label="Arrangements by inversion count">
        <thead><tr><th>Inversions</th>{Array.from({ length: cols }, (_, j) => <th key={j} data-role={step.need === j ? 'required' : ''}>{j}</th>)}</tr></thead>
        <tbody><tr><th>Arrangements</th>{step.row.map((w, j) => <td key={j} data-role={step.need === j ? 'required' : ''}>{w}</td>)}</tr></tbody>
      </table>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountInversions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Building a permutation left to right, a new value can be larger than all but k earlier values, which adds exactly k inversions for k from 0 to i.</p>
    <p>A requirement on a prefix keeps only the counts that match it, so the table after the last position counts the valid permutations.</p>
  </>} />
}
