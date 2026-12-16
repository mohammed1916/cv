import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/median-employee-salary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MedianEmployeeSalaryScene from './MedianEmployeeSalaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '569',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Rows as id,company,salary (one per line, at most 30)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: example.table ?? example.employees.map(e => `${e.id},${e.company},${e.salary}`).join('\n'),
  })),
  complexity: 'Time is O(n log n) for n rows, dominated by sorting each company group. Space is O(n) for the grouped rows. In SQL, the window functions usually run in a similar sort-based plan.',
  question: 'Write a SQL query that returns, for each company, the id, company and salary of its median employee row or rows.',
  approaches: [
    { name: 'Window functions over company groups', intuition: 'Number rows inside each company by salary and id, count the group, and keep the middle positions. An even group keeps two rows.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function MedianEmployeeSalaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MedianEmployeeSalaryScene run={run} step={step} />} />
}

export default withProblemStory(MedianEmployeeSalaryVisualizer, storyGuide);
