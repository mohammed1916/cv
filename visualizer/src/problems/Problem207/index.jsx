import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--207.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import CourseScheduleScene from './CourseScheduleScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '207',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'numCourses on line 1, [course, prerequisite] pairs as JSON on line 2 (visual limit 12 courses)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.numCourses}\n${JSON.stringify(example.prerequisites)}` })),
  complexity: 'Time is O(V + E) for V courses and E prerequisite pairs: each course and each edge is visited once. Space is O(V + E) for the graph and the recursion state.',
  question: 'Given a number of courses and prerequisite pairs [a, b] meaning b must be taken before a, decide whether every course can be taken.',
  approaches: [
    { name: 'DFS with three states', intuition: 'Mark courses unvisited, in progress, or finished. Reaching an in-progress course means a cycle.', time: 'O(V + E)', space: 'O(V + E)' },
    { name: 'Kahn topological sort', intuition: 'Repeatedly take courses with no unfinished prerequisites. If some course is never taken, a cycle blocks it.', time: 'O(V + E)', space: 'O(V + E)' },
  ],
}

const renderVisual = ({ run, step }) => <CourseScheduleScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CourseScheduleVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"A course can be taken only after all of its prerequisites are finished. If the dependencies loop back on themselves, some course can never start."}</p></>} />
}
