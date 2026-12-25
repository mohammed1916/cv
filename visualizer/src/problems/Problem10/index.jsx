import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/regular-expression-matching.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RegexMatchScene from './RegexMatchScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '10',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with text and pattern',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ text: example.s, pattern: example.p }),
  })),
  complexity: 'Time is O(m × n) for text length m and pattern length n. Space is O(m × n) for the table; each cell depends only on the row above or the two columns left.',
  question: 'Decide whether a pattern that uses "." (any one character) and "*" (zero or more of the preceding token) matches the whole text.',
  approaches: [
    { name: 'Bottom-up table over prefixes', intuition: 'Fill dp[i][j] for every text prefix and pattern prefix. A starred token either drops out entirely or absorbs one more matching character.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <RegexMatchScene run={run} step={step} />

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

export default function RegularExpressionMatchingVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each cell reuses earlier answers, so the table is filled once from top to bottom.</p>
  </>}
    />
  )
}
