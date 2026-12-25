import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Direct prerequisites', description: 'Mark each prerequisite pair as reachable.' },
    { id: 'pivot', label: 'Pivot course k', description: 'Let course k join pairs that both reach it and are reached from it.' },
    { id: 'relax', label: 'New reachability', description: 'Mark a pair reachable through course k.' },
    { id: 'done', label: 'Answer queries', description: 'Read each query from the closed matrix.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Courses (JSON with n, prerequisites, queries)',
  url: 'https://leetcode.com/problems/course-schedule-iv/',
  complexity: 'O(n^3 + q) time and O(n^2) space for the transitive closure. Visualization limited to 8 courses and 12 prerequisites.',
  question: "Given prerequisite pairs, answer whether one course must be finished before another.",
  approaches: [
    { name: "Floyd-Warshall closure", intuition: "Mark each course reachable through every intermediate course, then answer each query by lookup.", time: "O(n^3 + q)", space: "O(n^2)" },
    { name: "Per-query DFS", intuition: "Run a search from each query course and stop when the target is found.", time: "O(q * (n + e))", space: "O(n + e)" },
  ],
  examples: [
    { label: 'false, true', input: '{"n":2,"prerequisites":[[1,0]],"queries":[[0,1],[1,0]]}' },
    { label: 'true, true', input: '{"n":3,"prerequisites":[[1,2],[1,0],[2,0]],"queries":[[1,0],[1,2]]}' },
    { label: 'true, false, true', input: '{"n":5,"prerequisites":[[0,1],[1,2],[2,3],[3,4]],"queries":[[0,4],[4,0],[1,3]]}' },
    { label: 'Two courses, no prerequisites', input: '{"n":2,"prerequisites":[],"queries":[[0,1]]}' },
    { label: 'Repeated query', input: '{"n":2,"prerequisites":[[0,1]],"queries":[[0,1],[0,1]]}' },
    { label: 'Largest: chain of 8 courses', input: '{"n":8,"prerequisites":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]],"queries":[[0,7],[7,0],[3,5],[5,3],[1,6],[6,1]]}' },
    { label: 'Long run: 8 courses, 12 prerequisites', input: '{"n":8,"prerequisites":[[2,1],[2,5],[0,2],[6,7],[0,4],[3,5],[3,0],[2,0],[5,6],[4,5],[1,0],[4,7]],"queries":[[0,7],[2,4],[6,1],[3,4]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DistanceMatrixView label="Reachability: row course must come before column course (1 yes, 0 no)" matrix={step.matrix} activeCell={step.target ? { row: step.target[0], col: step.target[1] } : null} highlightedCells={step.highlighted} queueLabel="Queries" queue={step.queue} />
    <output aria-label="Answer">{step.phase === 'done' ? `Answers: ${run.result.map(String).join(', ')}` : 'Working...'}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CourseReachability() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A prerequisite chain can be long, so the check is transitive. Floyd-Warshall closes the relation: after pivot k, any pair linked through k is marked, and each query is a single lookup.</p>
  </>} />
}
