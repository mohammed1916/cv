import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ShiftQueueView from './ShiftQueueView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const phases = [
  { id: 'start', label: 'Start', description: 'Begin at the first task.' },
  { id: 'shift', label: 'Shift', description: 'A new shift receives its budget.' },
  { id: 'finish', label: 'Finish', description: 'A task completes inside the budget.' },
  { id: 'partial', label: 'Partial', description: 'The budget ends mid-task; progress carries over.' },
  { id: 'reset', label: 'Reset', description: 'Everything finished: end early and restart.' },
  { id: 'count', label: 'Count', description: 'Record the unfinished tasks.' },
  { id: 'done', label: 'Result', description: 'Report all shift counts.' },
]

const definition = {
  number: '4012',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with tasks (durations) and shifts (budgets)',
  url: 'https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/',
  complexity: 'O(n + m) time for n tasks and m shifts, since each task pointer only moves forward within a pass. The visualization caps tasks at 8 and shifts at 12.',
  question: "Feed a shift budget through a queue of tasks, carrying partial progress forward, and count the tasks still unfinished after each shift.",
  approaches: [
    { name: "Queue with carried progress", intuition: "Pass the budget through the tasks in order, carrying partial progress forward.", time: "O(n + m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Carry over', input: '{"tasks":[2,3],"shifts":[1,4,2]}' },
    { label: 'Early finish', input: '{"tasks":[5],"shifts":[5,5]}' },
    { label: 'Mixed', input: '{"tasks":[2,3,1],"shifts":[1,4,2,6]}' },
    { label: "Single task", input: '{"tasks":[4],"shifts":[4]}' },
    { label: "Equal tasks", input: '{"tasks":[3,3,3],"shifts":[3,3]}' },
    { label: "Maximum values and list lengths", input: '{"tasks":[30,30,30,30,30,30,30,30],"shifts":[60,60,60,60,60,60,60,60,60,60,60,60]}' },
    { label: "Long run: 8 tasks, 12 shifts", input: '{"tasks":[24,6,27,6,8,14,20,8],"shifts":[48,17,34,13,55,12,6,10,59,8,36,54]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ShiftQueueView run={run} step={step} />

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

export default function CountOfUnfinishedTasks() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Counts so far: ${step.answer.join(', ') || 'none'}.` : ''}
        </p>
      )}
    />
  )
}
