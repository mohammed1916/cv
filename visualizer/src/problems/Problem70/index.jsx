import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/climbing-stairs.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ClimbingStairsScene from './ClimbingStairsScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '70',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Number of steps n (1–45)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n) for the loop. Space is O(1) for the two rolling variables (the visual keeps the full row only for display).',
  question: 'Count the distinct ways to climb a staircase of n steps when each move climbs one or two steps.',
  approaches: [
    { name: 'Rolling two-variable DP', intuition: 'The ways to reach a step equal the ways to reach the step before plus the step before that. Keep only the last two values.', time: 'O(n)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <ClimbingStairsScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ClimbingStairsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

