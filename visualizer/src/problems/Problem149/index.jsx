import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/max-points-on-aline.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import MaxPointsOnALineScene from './MaxPointsOnALineScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '149',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'points (JSON array of [x, y] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.points) })),
  complexity: 'Time is O(n^2 log C) for n points with coordinates up to C, because each pair costs one gcd. Space is O(n) for one anchor\'s direction table.',
  question: 'Given distinct points on a plane, find the largest number of them that lie on one straight line.',
  approaches: [
    { name: 'Anchor and reduced direction', intuition: 'Fix each point as an anchor, reduce the offset to every later point by its gcd and sign, and count equal directions. A bucket of c points gives a line of c + 1.', time: 'O(n^2 log C)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <MaxPointsOnALineScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxPointsOnALineVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Each anchor keeps a table of reduced directions, so points that sit on the same line through that anchor share one bucket."}</p></>} />
}
