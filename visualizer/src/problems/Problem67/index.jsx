import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/add-binary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AddBinaryScene from './AddBinaryScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '67',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two binary strings separated by a space',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.a} ${example.b}` })),
  complexity: 'Time is O(max(m, n)) for strings of m and n bits, one column per position plus one for a final carry. Space is O(max(m, n)) for the result.',
  question: 'Given two binary strings, return their sum as a binary string. Each string has no leading zeros except the single digit 0.',
  approaches: [
    { name: 'Column addition from the right', intuition: 'Walk both strings from their last bit, add the two bits and the carry, emit the low bit, and carry the high bit. Keep going while a bit or a carry remains.', time: 'O(max(m, n))', space: 'O(max(m, n))' },
  ],
}

const renderVisual = ({ run, step }) => <AddBinaryScene run={run} step={step} />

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

export default function AddBinaryVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

