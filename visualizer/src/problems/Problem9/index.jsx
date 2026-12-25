import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/palindrome-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromeNumberScene from './PalindromeNumberScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '9',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'x (32-bit signed integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.value })),
  complexity: 'Time is O(log x), about half the digit count. Space is O(1).',
  question: 'Decide whether a 32-bit signed integer reads the same forwards and backwards, without converting it to a string.',
  approaches: [
    { name: 'Reverse the right half', intuition: 'Move digits from x into rev until x is no longer larger than rev. A palindrome then matches either as x = rev (even length) or x = rev div 10 (odd length, middle digit dropped).', time: 'O(log x)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PalindromeNumberScene run={run} step={step} />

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

export default function PalindromeNumberVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
