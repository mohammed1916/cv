import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Order the tasks by minimum minus actual, largest first.' },
    { id: 'task', label: 'Check start', description: 'Find the energy this task needs before it starts.' },
    { id: 'spend', label: 'Spend', description: 'Finishing the task uses up its actual energy.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum initial energy.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with tasks: up to 12 [actual, minimum] pairs',
  url: 'https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/',
  complexity: 'O(n log n) time for n tasks. The visualization caps tasks at 12.',
  question: "Order tasks so the starting energy is as small as possible, where each task needs a minimum energy to start and then spends its cost.",
  approaches: [
    { name: "Sort by slack", intuition: "Sort tasks by minimum minus actual cost, then accumulate the largest energy needed.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"tasks":[[1,2],[2,4],[4,8]]}' },
    { label: 'Example 2', input: '{"tasks":[[1,3],[2,4],[10,11],[10,12],[8,9]]}' },
    { label: 'One task', input: '{"tasks":[[1,1]]}' },
    { label: 'Equal pairs', input: '{"tasks":[[2,4],[2,4],[2,4]]}' },
    { label: 'Largest bounds', input: '{"tasks":[[1,100],[100,100],[1,100],[100,100],[1,100],[100,100],[1,100],[100,100],[1,100],[100,100],[1,100],[100,100]]}' },
    { label: 'Long run: 12 tasks', input: '{"tasks":[[18,46],[44,72],[13,56],[37,83],[30,61],[15,54],[5,13],[25,52],[22,33],[26,45],[36,49],[34,65]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Tasks [actual, minimum]" length={run.input.tasks.length} valueAt={index => `[${run.input.tasks[index].join(', ')}]`} active={step.task} />
    <output aria-label="Energy">{`Spent so far: ${step.spent}; best initial energy: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumInitialEnergy() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A task with a large slack needs a lot of energy to start, but leaves little to spend, so tasks with the largest slack go first.</p>
    <p>Before each task, the energy must cover everything spent earlier plus that task's minimum. The largest of those totals is the answer.</p>
  </>} />
}
