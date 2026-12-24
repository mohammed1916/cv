import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import TaskTreeView from './TaskTreeView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const phases = [
  { id: 'start', label: 'Setup', description: 'Build the adjacency lists.' },
  { id: 'root', label: 'New root', description: 'Choose the next node as the root.' },
  { id: 'node', label: 'Finish node', description: 'Compute one node finish time.' },
  { id: 'keep', label: 'Keep', description: 'This root is the best so far.' },
  { id: 'skip', label: 'Skip', description: 'This root is not better.' },
  { id: 'done', label: 'Result', description: 'Report the smallest root finish time.' },
]

const definition = {
  number: '3967',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with baseTime (per node) and edges (pairs of node indices)',
  url: 'https://leetcode.com/problems/finish-time-of-tasks-ii/',
  complexity: 'O(n^2) time for the visualization, which tries each root with a full traversal; O(n) space per traversal. The visualization caps the tree at 8 nodes and base times at 9.',
  question: "For a tree of tasks, choose the root that gives the earliest finish time.",
  approaches: [
    { name: "Try every root", intuition: "Recompute the finish times for each root with a full traversal and keep the earliest.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Path', input: '{"baseTime":[1,1,1],"edges":[[0,1],[1,2]]}' },
    { label: 'Branch', input: '{"baseTime":[2,4,1,3],"edges":[[0,1],[1,2],[1,3]]}' },
    { label: 'Pair', input: '{"baseTime":[3,5],"edges":[[0,1]]}' },
    { label: "Single node", input: '{"baseTime":[5],"edges":[]}' },
    { label: "Equal branches", input: '{"baseTime":[2,2,2],"edges":[[0,1],[0,2]]}' },
    { label: "Largest base times on a star", input: '{"baseTime":[9,9,9,9,9,9,9,9],"edges":[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7]]}' },
    { label: "Long run: 8 nodes", input: '{"baseTime":[7,1,1,5,3,8,3,1],"edges":[[0,1],[1,2],[1,3],[2,4],[3,5],[4,6],[5,7]]}' },
  ],
}

const renderTrace = ({ run, step }) => <TaskTreeView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function FinishTimeOfTasksII() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} template={template} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Answer so far: ${step.best ?? 'none yet'}.` : ''}
        </p>
      )}
    />
  )
}
