import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/second-highest-salary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SecondHighestSalaryScene from './SecondHighestSalaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '176',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Employees (JSON object with an employees array)',
  // The preset's n field belongs to the Nth-rank problem, so only the employee rows are passed here.
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ employees: example.employees }) })),
  intuition: 'Keep the best and second-best distinct salaries. A repeated top salary changes neither slot, so duplicates are harmless.',
  complexity: 'Time is O(n) for one scan. Space is O(1): two slots hold the answer candidates.',
  question: 'From an Employee table of salaries, return the second highest distinct salary as one value, or null when fewer than two distinct salaries exist.',
  approaches: [
    { name: 'Two slots in one pass', intuition: 'Track the highest and second-highest distinct values. Equal salaries never change either slot, so duplicates are harmless.', time: 'O(n)', space: 'O(1)' },
  ],
}

function SecondHighestSalaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SecondHighestSalaryScene run={run} step={step} />} />
}

export default withProblemStory(SecondHighestSalaryVisualizer, storyGuide);
