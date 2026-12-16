import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/employees-earning-more.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EmployeesEarningMoreScene from './EmployeesEarningMoreScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '181',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Employees (JSON array of { id, name, salary, managerId })',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.employees) })),
  complexity: 'Time is O(n) expected with an id lookup map for n employees. Space is O(n) for that map.',
  question: 'List the names of employees whose salary is strictly greater than their manager\'s salary.',
  approaches: [
    { name: 'Lookup manager by id', intuition: 'Index employees by id once, then compare each employee with the row that its managerId names.', time: 'O(n)', space: 'O(n)' },
  ],
}

function EmployeesEarningMoreVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EmployeesEarningMoreScene run={run} step={step} />} />
}

export default withProblemStory(EmployeesEarningMoreVisualizer, storyGuide);
