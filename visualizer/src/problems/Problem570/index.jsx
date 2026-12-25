import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ManagerReportsScene from './ManagerReportsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Authored tables for this workspace (not copied from any statement).
const examples = [
  { label: 'Exactly five reports qualifies', input: '1,Ada,null\n2,Ben,1\n3,Cy,1\n4,Dee,1\n5,Eli,1\n6,Fay,1\n7,Gus,2\n8,Hal,2' },
  { label: 'Four reports does not qualify', input: '10,Kai,null\n11,Lee,10\n12,Mo,10\n13,Nia,10\n14,Oz,10' },
  { label: 'Unknown manager drops out', input: '20,Pat,null\n21,Quin,20\n22,Rae,20\n23,Sam,20\n24,Tia,20\n25,Uma,20\n26,Vic,99' },
];

const definition = {
  ...algorithm,
  number: '570',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Employee rows: id,name,managerId (one per line; managerId may be null)',
  examples,
  complexity: 'Procedural emulation: one pass over the rows to join and count, then one pass over the groups. Time is O(n) with a hash map, and space is O(n).',
  question: 'Given an employee table where each row names its manager, return the names of managers who have at least five direct reports.',
  approaches: [
    { name: 'Self-join, group, and filter', intuition: 'Join each employee to the manager row it names, count the reports per manager, and keep the managers whose count reaches five.', time: 'O(n)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ManagerReportsScene run={run} step={step} />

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

function ManagersVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default ManagersVisualizer;
