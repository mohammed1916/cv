import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Nothing taken', description: 'No course is finished; only courses without prerequisites are ready.' },
    { id: 'semester', label: 'Next semester', description: 'Extend every set of finished courses by one semester.' },
    { id: 'expand', label: 'Expand set', description: 'Take the allowed number of ready courses from this finished set.' },
    { id: 'done', label: 'Complete', description: 'Report the number of semesters.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Courses (JSON object with n, relations as [before, after] pairs, and k)',
  url: 'https://leetcode.com/problems/parallel-courses-ii/',
  complexity: 'O(2^n * n) states with subset enumeration per state. The visualization caps input at 8 courses.',
  question: "Find the minimum number of semesters to finish all courses when at most k can be taken per semester.",
  approaches: [
    { name: "Bitmask DP over finished courses", intuition: "Each state is the set of finished courses; take up to k ready courses from it each semester.", time: "O(2^n * n)", space: "O(2^n)" },
  ],
  examples: [
    { label: 'Diamond of prerequisites', input: '{"n":5,"relations":[[1,3],[2,3],[3,5],[4,5]],"k":2}' },
    { label: 'Two independent chains', input: '{"n":6,"relations":[[1,2],[1,4],[6,5]],"k":2}' },
    { label: 'Single course', input: '{"n":1,"relations":[],"k":1}' },
    { label: 'No prerequisites', input: '{"n":3,"relations":[],"k":2}' },
    { label: 'Chain of eight', input: '{"n":8,"relations":[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]],"k":8}' },
    { label: 'Long run: 8 courses', input: '{"n":8,"relations":[[1,2],[1,3],[1,5],[1,6],[1,7],[1,8],[2,7],[3,5],[4,6],[6,8]],"k":3}' },
  ],
}

const ROLE_TEXT = { taken: 'finished', ready: 'ready', waiting: 'waiting' }

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Courses" length={run.input.n} valueAt={i => `Course ${i + 1}`}
      roleAt={i => (step.roles ? ROLE_TEXT[step.roles[i]] : '')} />
    <RecordStateTable label="Prerequisite map: course -> must finish first" columns={['course', 'prerequisites', 'state']}
      rows={Array.from({ length: run.input.n }, (_, i) => ({
        course: i + 1,
        prerequisites: run.input.relations.filter(([, b]) => b === i + 1).map(([a]) => a).join(', ') || 'none',
        state: step.roles ? ROLE_TEXT[step.roles[i]] : '—',
      }))} />
    <output aria-label="Status">{step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ParallelCourses() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A set of finished courses is a bitmask. A course is ready when all its prerequisites are inside the mask.</p>
    <p>Finishing more courses never delays the rest, so each semester takes the largest allowed number of ready courses.</p>
  </>} />
}
