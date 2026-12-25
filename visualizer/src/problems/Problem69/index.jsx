import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/sqrtx.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SqrtxScene from './SqrtxScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '69',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'x (a whole number from 0 to 2147483647)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.x) })),
  complexity: 'Time is O(log x) because the interval halves each step. Space is O(1). The largest midpoint is about 2^30, so its square is about 2^60; fixed-width languages still need a wider type.',
  question: 'Given a non-negative integer x, return the floor of its square root (the largest integer whose square is at most x), without using a built-in power or root function.',
  approaches: [
    { name: 'Binary search on the answer', intuition: 'Search the integers from 2 to x // 2. If a midpoint squares to x return it; if its square is too small move the lower bound up, and if too big move the upper bound down. The last valid upper bound is the floor.', time: 'O(log x)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <SqrtxScene run={run} step={step} />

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

export default function SqrtxVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

