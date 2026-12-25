import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { parseInput, buildTrace, code, python } from './algorithm'
import JobView from './JobView'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The job begins at time zero.' },
    { id: 'step', label: 'Step', description: 'A step finishes before the cancel time.' },
    { id: 'cancel', label: 'Cancel', description: 'The next step would finish too late.' },
    { id: 'done', label: 'Result', description: 'Report the outcome.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with steps (durations in ms) and cancelAt',
  url: 'https://leetcode.com/problems/design-cancellable-function/',
  complexity: 'O(steps) time. The visualization models timing only, not the user callback.',
  question: "Build a function that can be cancelled after it starts, with a cancel callback that stops future invocations.",
  approaches: [
    { name: "Timer with a cancel flag", intuition: "Schedule the calls with a timer and clear the timer when the cancel function is called.", time: "O(steps)", space: "O(1)" },
  ],
  examples: [
    { label: 'Cancelled midway', input: '{"steps":[20,30,50,10],"cancelAt":60}' },
    { label: 'Finishes first', input: '{"steps":[20,30],"cancelAt":80}' },
    { label: 'Single step, cancelled at start', input: '{"steps":[5],"cancelAt":0}' },
    { label: 'Cancel lands on a step boundary', input: '{"steps":[20,30,50],"cancelAt":50}' },
    { label: 'Largest job: 8 steps of 100', input: '{"steps":[100,100,100,100,100,100,100,100],"cancelAt":1000}' },
    { label: 'Long run: 8 steps, cancel at 400', input: '{"steps":[97,86,70,91,47,89,25,71],"cancelAt":400}' },
  ],
}

const renderVisual = ({ run, step }) => <JobView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function DesignCancellableFunction() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Cancel is checked before each step is allowed to complete. Steps already finished stay finished; the one that would end after the cancel point gets the Cancelled error instead.</p>
    <p>If the job finishes first, its return value is the promise's result.</p>
  </>} />
}
