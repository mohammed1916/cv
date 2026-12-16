import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/department-top-three-salaries.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DepartmentTopThreeSalariesScene from './DepartmentTopThreeSalariesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '185',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tables as JSON: employees and departments',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ employees: example.employees, departments: example.departments }),
  })),
  complexity: 'Time is O(E²) in this walkthrough, which recomputes each partition for every row; a sorted partition makes it O(E log E). Space is O(E).',
  question: 'Given Employee and Department tables, return the employees whose salary is among the top three distinct salaries of their department. Ties at those salaries all count.',
  intuition: 'Rank each row inside its department by distinct salary, then keep only ranks 1 to 3. Ties share a rank, so a department can return more than three employees.',
  approaches: [
    { name: 'DENSE_RANK window function', intuition: 'Rank each employee within its department by salary, descending, with dense ranks so equal salaries share a rank. Keep ranks 1 to 3, then join department names.', time: 'O(E log E)', space: 'O(E)' },
    { name: 'Distinct top values per department', intuition: 'Collect the distinct salaries of each department, keep its three largest values, and return employees holding one of them.', time: 'O(E log E)', space: 'O(E)' },
  ],
}

function DepartmentTopThreeSalariesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DepartmentTopThreeSalariesScene run={run} step={step} />} />
}

export default withProblemStory(DepartmentTopThreeSalariesVisualizer, storyGuide);
