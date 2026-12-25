import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseIntegerScene from './ReverseIntegerScene';
import edgeCaseData from './edgeCaseData.json'

// Independently authored walkthrough and boundary-case inputs for this page.
const authoredExamples = [
  { label: 'Mixed digits', x: 5081 },
  { label: 'Negative with trailing zero', x: -2600 },
  { label: 'Upper overflow', x: 1000000009 },
  { label: 'Lower overflow', x: -1000000009 },
  { label: 'Single digit', x: 7 },
];

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '7',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'x (32-bit signed integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.x) })),
  complexity: 'Time is O(log |x|), one step per decimal digit. Space is O(1).',
  question: 'Reverse the decimal digits of a signed 32-bit integer, and return 0 if the reversed value does not fit in the same 32-bit range.',
  approaches: [
    { name: 'Pop and push with bound checks', intuition: 'Pop the last digit of x, then check res × 10 + digit against the 32-bit limits before pushing it, so the check happens before any overflow.', time: 'O(log |x|)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ReverseIntegerScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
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

export default function ReverseIntegerVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
