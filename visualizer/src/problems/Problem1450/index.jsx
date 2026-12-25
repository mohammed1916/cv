import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, codeLines, python, pythonLineMap, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const examples = [
  { label: 'Four classmates', input: '{"start":[2,6,9,4],"end":[5,8,12,9],"query":7}' },
  { label: 'Cross-check at a shared start', input: '{"start":[1,5,5],"end":[4,7,9],"query":5}' },
  { label: 'Nobody free at that hour', input: '{"start":[8,10],"end":[9,12],"query":5}' },
  { label: 'Late last minute', input: '{"start":[1,2],"end":[60,100],"query":100}' },
  { label: 'Twenty students, one shared window', input: '{"start":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],"end":[50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50],"query":25}' },
  { label: 'Single late student', input: '{"start":[10],"end":[30],"query":25}' },
]

const definition = {
  question: 'Count students who are doing homework at a given time.',
  intuition: 'A student is busy at the query time exactly when start is at most the query and the query is at most end. Each student can be checked on their own, so one pass over the list gives the count.',
  approaches: [
    { name: 'Interval check', intuition: 'Count students whose start and end bracket the query time.', time: 'O(n)', space: 'O(1)' },
  ],
  number: '1450', phases, parse: parseInput, build: buildTrace, code: codeLines, python, pythonLineMap, examples,
  inputLabel: 'Object with start, end and query (JSON)',
  url: 'https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/',
  complexity: 'O(n) time for n students, and O(1) extra space.',
}

const renderVisual = ({ run, step }) => {
      const s = step.snapshot
      return <>
        <RecordStateTable label={`Students checked at time ${s.query}`} columns={['student', 'start', 'end', 'busy']} rows={s.rows} activeRow={s.current ?? -1} />
        <StackLane title="Students doing homework" items={[`${s.count} of ${run.input.start.length}`]} />
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Interval check:</strong> each student is an interval, and the query time is either inside it or not, so one comparison per student decides.</p>
      <p>{step.message}</p>
    </>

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

export default function HomeworkTimeVisualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
