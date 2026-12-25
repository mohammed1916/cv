import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/zigzag-conversion.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ZigzagScene from './ZigzagScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '6',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Line 1: s. Line 2: numRows',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s}\n${example.numRows}` })),
  complexity: 'Time is O(n) for n characters, one pass that appends each character once. Space is O(n) for the row buckets and the output.',
  question: 'Write the characters of s in a zigzag across numRows rows, then read the rows from top to bottom and return the concatenated string.',
  approaches: [
    { name: 'Row buckets with a direction', intuition: 'Keep a cursor row and a direction. Append each character to the cursor row, reverse direction at the top and bottom rows, then join the buckets.', time: 'O(n)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ZigzagScene run={run} step={step} />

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

export default function ZigzagConversionVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
