import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Set the search over seconds and confirm the full length can work.' },
    { id: 'probe', label: 'Test second', description: 'Schedule the decrements before each index’s last marking second.' },
    { id: 'done', label: 'Answer', description: 'Report the earliest second, or -1 when no second works.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 4 values, 0 to 3) and changeIndices (1 to 8 one-based indices) (JSON)',
  url: 'https://leetcode.com/problems/earliest-second-to-mark-indices-i/',
  complexity: 'O(log m * (n + m)) time for the check. The visualization caps n at 4 and m at 8.',
  question: "Find the earliest second by which all indices can be marked, given that each index needs a scheduled change.",
  approaches: [
    { name: "Binary search with feasibility check", intuition: "Binary search the answer and check greedily whether the required marks fit before that second.", time: "O(m log m)", space: "O(n + m)" },
    { name: "Scan every second", intuition: "Test each second in order until a feasible one is found.", time: "O(m^2)", space: "O(n + m)" },
  ],
  examples: [
    { label: 'Three indices, late marks', input: '{"nums":[1,0,3],"changeIndices":[3,1,2,2,3,1,2,3]}' },
    { label: 'One index, three marks', input: '{"nums":[2],"changeIndices":[1,1,1]}' },
    { label: 'Single index', input: '{"nums":[0],"changeIndices":[1]}' },
    { label: 'Equal values', input: '{"nums":[2,2],"changeIndices":[1,2,1,2]}' },
    { label: 'Largest values', input: '{"nums":[3,3,3,3],"changeIndices":[1,2,3,4,1,2,3,4]}' },
    { label: 'Long run: 8 changes', input: '{"nums":[1,2,3,0],"changeIndices":[4,1,2,3,4,1,2,3]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Second search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <IndexedSequence label="Last marking second per index (0 means never seen)" length={run.input.nums.length} valueAt={i => step.last[i] ?? 0} roleAt={i => `needs ${run.input.nums[i]}`} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EarliestSecondMarkIndicesOne() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An index can be marked at a second only when its value is already zero, so its decrements must all come before its last appearance.</p>
    <p>Each second holds one action. Seconds that are a last appearance are reserved for marking, and the rest are free for decrements, which a deadline count checks.</p>
  </>} />
}
