import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/nth-highest-salary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NthHighestSalaryScene from './NthHighestSalaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '177',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Employees and rank (JSON object with employees and n)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ employees: example.employees, n: example.n }) })),
  complexity: 'Time is O(m × n log n) for m rows with a sorted list of at most n values. Space is O(n).',
  intuition: 'We keep a sorted list of the top n distinct salaries and repeat for each row until every row is read.',
  question: 'Given an Employee table of salaries and a rank n, return the nth highest distinct salary, or null when fewer than n distinct salaries exist.',
  approaches: [
    { name: 'Keep the top n distinct values', intuition: 'Scan the salaries once, skip repeats, keep a sorted list of at most n distinct values, and drop anything below rank n.', time: 'O(m × n log n)', space: 'O(n)' },
  ],
}

function NthHighestSalaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NthHighestSalaryScene run={run} step={step} />} />
}

export default withProblemStory(NthHighestSalaryVisualizer, storyGuide);
