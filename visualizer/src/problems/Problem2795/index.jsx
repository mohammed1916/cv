import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Launch', description: 'All tasks start before any finishes.' },
    { id: 'step', label: 'Finish', description: 'Each task writes into its own slot.' },
    { id: 'done', label: 'Result', description: 'Results follow the input order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a tasks array of { value, delay } entries',
  url: 'https://leetcode.com/problems/parallel-execution-of-promises-for-individual-results-retrieval/',
  complexity: 'O(n log n) here because the visual sorts tasks by delay. The real work is O(n).',
  question: "Run a list of promises concurrently and collect their results in their original order.",
  approaches: [
    { name: "Start all and await in order", intuition: "Start every task at once and await each result in the input order.", time: "O(n) overlapping work", space: "O(n)" },
    { name: "Sequential awaiting", intuition: "Await one task after another; correct but slower.", time: "O(total time)", space: "O(n)" },
  ],
  examples: [
    { label: 'Out of order', input: '{"tasks":[{"value":"slow","delay":90},{"value":"fast","delay":10},{"value":"mid","delay":40}]}' },
    { label: 'Single task', input: '{"tasks":[{"value":"only","delay":0}]}' },
    { label: 'Equal delays keep input order', input: '{"tasks":[{"value":"a","delay":5},{"value":"b","delay":5},{"value":"c","delay":5}]}' },
    { label: 'Boundary: delays 0 and 1000', input: '{"tasks":[{"value":"slow","delay":1000},{"value":"now","delay":0}]}' },
    { label: 'Long run: 10 tasks', input: '{"tasks":[{"value":"t0","delay":37},{"value":"t1","delay":98},{"value":"t2","delay":66},{"value":"t3","delay":11},{"value":"t4","delay":22},{"value":"t5","delay":14},{"value":"t6","delay":37},{"value":"t7","delay":77},{"value":"t8","delay":28},{"value":"t9","delay":3}]}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label="Result slots" length={step.out.length} valueAt={i => step.out[i]} active={step.at}
      roleAt={i => (i === step.at ? 'finished now' : step.out[i] === '…' ? 'waiting' : 'filled')} />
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

export default function ParallelPromiseResults() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Completion order is different from input order, so each result is stored at its own index instead of being appended.</p>
  </>} />
}
