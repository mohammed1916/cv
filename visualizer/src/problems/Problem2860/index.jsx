import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Start counting how many students have each value.' },
    { id: 'count', label: 'Count', description: 'Add one student to its value bucket.' },
    { id: 'check', label: 'Check', description: 'Test whether a group of size k makes everyone happy.' },
    { id: 'done', label: 'Result', description: 'Report the number of valid group sizes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (student values from 0 to n minus 1)',
  url: 'https://leetcode.com/problems/happy-students/',
  complexity: 'O(n) time with a counting array of size n + 1.',
  question: "Count the ways to choose a group of students so that each selected student is happy with the group size.",
  approaches: [
    { name: "Counting sort with prefix count", intuition: "A group size k works when exactly k students have a value below k and the student with value k is not selected; count valid sizes.", time: "O(n)", space: "O(n)" },
    { name: "Try each group size", intuition: "For each size, check the condition on the sorted values.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two groups', input: '{"nums":[4,4,1,0,4,2]}' },
    { label: 'Single group', input: '{"nums":[2,3,0,1,4]}' },
    { label: "Single student", input: "{\"nums\":[0]}" },
    { label: "Equal values share one bucket", input: "{\"nums\":[1,1,1]}" },
    { label: "Maximum values, n = 12", input: "{\"nums\":[11,0,11,0,11,0,11,0,11,0,11,0]}" },
    { label: "Long run: 12 students", input: "{\"nums\":[4,8,1,6,5,0,1,10,5,10,5,3]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ step }) => <>
    <IndexedSequence label="students with value v" length={step.count.length} valueAt={i => step.count[i]} active={step.k >= 0 ? step.k : -1} />
    <output aria-label="Group check">{`group size k = ${step.k >= 0 ? step.k : 'none'}, below k = ${step.less}, ways = ${step.ways}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function HappyStudents() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>If k students are selected, a selected student is happy only when its value is below k, and an unselected one only when its value is above k. So the selected set is forced: every student with a value below k.</p>
    <p>A size k works exactly when that forced set has k students and no student has the value k. Each valid k is one distinct way.</p>
  </>} />
}
