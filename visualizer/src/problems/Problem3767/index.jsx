import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Baseline', description: 'Every task starts on technique 2.' },
    { id: 'take', label: 'Switch', description: 'Switch a task with the next largest gain.' },
    { id: 'skip', label: 'Keep', description: 'Leave a task on technique 2 when its gain does not help.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tasks (JSON object with technique1, technique2, k)',
  url: 'https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/',
  complexity: 'O(n log n) time for sorting the gains. The visualization caps n at 20.',
  question: "Choose k tasks to switch to the better technique so that the total points are maximised.",
  approaches: [
    { name: "Switch the largest gains", intuition: "Start from the baseline and switch the tasks with the largest gains while keeping at least k switches.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three points, one swap', input: '{"technique1":[4,9,2],"technique2":[3,7,8],"k":1}' },
    { label: 'Six reversed pairs, k three', input: '{"technique1":[10,20,30,40,50,60],"technique2":[60,50,40,30,20,10],"k":3}' },
    { label: "Single point pair", input: "{\"technique1\":[4],\"technique2\":[9],\"k\":1}" },
    { label: "All points equal", input: "{\"technique1\":[5,5],\"technique2\":[5,5],\"k\":1}" },
    { label: "Largest points, full k", input: "{\"technique1\":[1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1,1,1,1,1,1,1,1,1,1],\"technique2\":[1,1,1,1,1,1,1,1,1,1,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000],\"k\":20}" },
    { label: "Long run: 20 points", input: "{\"technique1\":[573,261,374,618,574,551,434,518,34,20,523,469,621,584,710,5,556,965,133,665],\"technique2\":[674,953,502,382,147,95,540,238,147,739,508,239,751,298,561,916,2,918,487,18],\"k\":10}" },
  ],
}

const renderVisualStep = ({ step }) => (
    <IndexedSequence label="Gains, largest first" length={step.sorted.length} valueAt={i => step.sorted[i]}
      active={step.index} roleAt={i => (step.index >= 0 && i <= step.index ? (step.sorted[i] > 0 ? 'to technique 1' : 'forced') : '')} />
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximizePointsAfterChoosingKTasks() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Gains are technique1 minus technique2. The first k tasks in gain order must use technique 1, and any later gain is taken only if it is positive.</p>
  </>} />
}
