import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/department-highest-salary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DepartmentHighestSalaryScene from './DepartmentHighestSalaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '184',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tables as JSON: employees and departments',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ employees: example.employees, departments: example.departments }),
  })),
  complexity: 'Time is O(E²) for the correlated subquery as written (E employees), or O(E) with a per-department maximum table. Space is O(D + E) for the department names and the maxima.',
  question: 'Given Employee and Department tables, return each department name with the employees whose salary is the highest in that department. Several employees may tie.',
  approaches: [
    { name: 'Correlated MAX subquery', intuition: 'For each employee, compute the maximum salary among colleagues in the same department, then keep rows equal to it.', time: 'O(E²)', space: 'O(1) extra' },
    { name: 'Per-department maximum table', intuition: 'Find each department maximum in one pass, then keep employees whose salary matches their department maximum.', time: 'O(E)', space: 'O(D)' },
  ],
}

function DepartmentHighestSalaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DepartmentHighestSalaryScene run={run} step={step} />} />
}

export default withProblemStory(DepartmentHighestSalaryVisualizer, storyGuide);
