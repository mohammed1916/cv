import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/letter-combinations.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LetterCombinationsScene from './LetterCombinationsScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '17',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Digits (text of 2–9)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.digits })),
  complexity: 'Time is O(4^n × n) for n ≤ 4 digits (each digit adds up to four letters, and each string is copied). Space is O(n) for the path plus the output.',
  question: 'Given digits 2–9, list every letter combination that a phone keypad mapping could spell, one letter per digit.',
  approaches: [
    { name: 'Backtracking over the keypad', intuition: 'Append one letter per digit level, record a path when every digit has a letter, then undo the last letter to try the next one.', time: 'O(4^n × n)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <LetterCombinationsScene run={run} step={step} />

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

export default function LetterCombinationsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
