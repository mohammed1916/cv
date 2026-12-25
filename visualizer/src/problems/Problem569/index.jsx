import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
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

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MedianEmployeeSalaryScene run={run} step={step} />

// The reasoning line is the trace's own explanation of the frame (why, then what happened).
const renderReasoning = ({ step }) => <p>{[step.why, step.message].filter(Boolean).join(' ')}</p>

// Edge cases whose example input parses with this folder's parse step; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function MedianEmployeeSalaryVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default MedianEmployeeSalaryVisualizer;
