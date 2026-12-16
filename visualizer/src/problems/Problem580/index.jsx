import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/count-students.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountStudentsScene from './CountStudentsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '580',
  intuition: 'We do this step for each student row and repeat it until every row is counted, then list the department totals.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Student rows (JSON array with student_name and department_id)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.students) })),
  complexity: 'Time is O(n) for n student rows, using one dictionary of department counts. Space is O(d) for d distinct departments.',
  question: 'Given student rows that each name a department, report how many students each department has, ordered by department.',
  approaches: [
    { name: 'Group and count', intuition: 'Add one to a department counter for every row, then list the counters in department order.', time: 'O(n)', space: 'O(d)' },
  ],
}

function CountStudentsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountStudentsScene run={run} step={step} />} />
}

export default withProblemStory(CountStudentsVisualizer, storyGuide);
