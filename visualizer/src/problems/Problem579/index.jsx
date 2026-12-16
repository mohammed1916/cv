import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/cumulative-salary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CumulativeSalaryScene from './CumulativeSalaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '579',
  intuition: 'We do this step for each employee-month and repeat it until every eligible month has a rolling sum, then order and stop.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Employee rows (JSON array of {id, month, salary})',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.employees) })),
  complexity: 'Time is O(r²) for r rows in the worst case, because each row scans its employee rows. Space is O(r) for the stored results.',
  question: 'For each employee, report a rolling three-month salary total for every recorded month except the latest one, ordered by id and then by month, latest first.',
  approaches: [
    { name: 'Per-row window scan', intuition: 'For each row, add the same employee\'s rows whose months fall in the three months ending at that row, skipping the latest month.', time: 'O(r²)', space: 'O(r)' },
  ],
}

function CumulativeSalaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CumulativeSalaryScene run={run} step={step} />} />
}

export default withProblemStory(CumulativeSalaryVisualizer, storyGuide);
