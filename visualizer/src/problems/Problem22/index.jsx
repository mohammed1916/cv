import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GenerateParenthesesScene from './GenerateParenthesesScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '22',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number of pairs n (1 to 8)',
  examples: [
    { label: 'Two pairs', input: '2' },
    { label: 'Four pairs, many branches', input: '4' },
    { label: 'Five pairs', input: '5' },
    { label: 'Largest allowed', input: '8' },
  ],
  complexity: 'Time is O(n × C(n)), where C(n) is the nth Catalan number: each answer has 2n characters and the search visits only prefixes that can still be completed. Extra space besides the output is O(n) for the recursion depth.',
  question: 'Given n pairs, produce every string of well-formed parentheses that uses exactly n opening and n closing brackets.',
  approaches: [
    { name: 'Backtracking with open and close counts', intuition: 'Append an opener while fewer than n are used, and a closer while it would not outnumber the openers. Only balanced prefixes are ever extended.', time: 'O(n × C(n))', space: 'O(n)' },
    { name: 'Generate all strings and filter', intuition: 'Enumerate every string of 2n brackets and keep the balanced ones. Correct, but it tries 2^(2n) strings instead of only the valid prefixes.', time: 'O(n × 4^n)', space: 'O(n)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <GenerateParenthesesScene run={run} step={step} />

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

export default function GenerateParenthesesVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
