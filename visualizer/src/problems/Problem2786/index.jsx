import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The first position starts the walk with its own value.' },
    { id: 'visit', label: 'Visit position', description: 'Pick the earlier position that leaves the best score after any parity penalty.' },
    { id: 'done', label: 'Complete', description: 'Report the best score at any position.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and x (JSON)',
  url: 'https://leetcode.com/problems/visit-array-positions-to-maximize-score/',
  complexity: 'O(n^2) time and O(n) space. The visualization caps n at 10.',
  question: "Start at position 0 and visit later positions, earning each value minus a penalty when parity changes; maximize the total score.",
  approaches: [
    { name: "Dynamic programming over positions", intuition: "Let best[i] be the highest score ending at i, and combine the best earlier state with the parity penalty.", time: "O(n^2)", space: "O(n)" },
    { name: "Two running best values by parity", intuition: "Only the best even-parity and odd-parity states matter, so keep two running maxima.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six values, x of seven', input: '{"nums":[4,8,1,6,2,9],"x":7}' },
    { label: 'Example 2', input: '{"nums":[2,4,6],"x":1}' },
    { label: 'Single value equal to x', input: '{"nums":[4],"x":4}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"x":5}' },
    { label: 'Boundary: 20 and 1', input: '{"nums":[20,1,20,1,20,1,20,1,20,1],"x":20}' },
    { label: 'Long run: 10 values', input: '{"nums":[14,9,12,16,7,13,3,17,3,20],"x":7}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Best score ending at each position" length={run.input.nums.length} valueAt={i => (step.best[i] === null ? '-' : step.best[i])}
      active={step.index} roleAt={i => (step.from >= 0 && i === step.from ? 'from' : '')} />
    <output aria-label="Move">{step.from >= 0 ? `Position ${step.index} comes from ${step.from}` : `Values ${run.input.nums.join(', ')} with penalty ${run.input.x}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function VisitArrayPositions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Moving forward from an earlier position adds the current value, and changing parity costs x. The best score at a position comes from the best earlier position after its penalty.</p>
    <p>Keeping the best score per position means each choice reuses a result that is already known.</p>
  </>} />
}
