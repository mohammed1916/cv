import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import PoolView from './PoolView'

const definition = {
  number: '2636',
  phases: [
    { id: 'start', label: 'Start tasks', description: 'Fill the pool up to the limit.' },
    { id: 'finish', label: 'Finish', description: 'The earliest running task ends.' },
    { id: 'done', label: 'Result', description: 'Total time.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with limit (1 to 4) and durations (whole milliseconds, up to 8 tasks)',
  url: 'https://leetcode.com/problems/promise-pool/',
  complexity: 'O(n^2) time with this simple list (a heap would give O(n log n)), O(n) space.',
  question: "Run a list of asynchronous tasks with at most a fixed number of them active at once and return the results.",
  approaches: [
    { name: "Pool with a pending queue", intuition: "Start up to the limit, and start the next task each time one settles.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Pool of two', input: '{"limit":2,"durations":[300,100,200,50]}' },
    { label: 'Pool of one', input: '{"limit":1,"durations":[10,20]}' },
    { label: 'Single zero duration', input: '{"limit":1,"durations":[0]}' },
    { label: 'Equal durations', input: '{"limit":2,"durations":[100,100,100,100]}' },
    { label: 'Largest pool with alternating limits', input: '{"limit":4,"durations":[500,0,500,0,500,0,500,0]}' },
    { label: 'Long run: eight durations', input: '{"limit":3,"durations":[496,317,243,241,496,136,41,254]}' },
  ],
}

const renderVisual = ({ step }) => <PoolView view={step.view} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function PromisePool() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The pool keeps at most limit tasks in flight. Finishing one frees a slot, and the next waiting task takes it straight away.</p>
      <p>The total time is when the last task ends.</p>
    </>} />
}
