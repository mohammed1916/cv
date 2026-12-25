import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/valid-parentheses.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ValidParenthesesScene from './ValidParenthesesScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '20',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Bracket string (only ( ) [ ] { })',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n): each character is read once and each push or pop is constant work. Space is O(n) for the stack in the worst case, when every character is an opener.',
  question: 'Decide whether a string of brackets is well formed: every opener is closed by the same kind of bracket, in the right order.',
  approaches: [
    { name: 'Stack of openers', intuition: 'Push each opener. A closer must match the top of the stack, which is then popped. Leftover openers mean invalid.', time: 'O(n)', space: 'O(n)' },
    { name: 'Repeated pair deletion', intuition: 'Delete adjacent matching pairs until none remain; the string is valid if nothing is left. Simple to state, but it can rescan the string many times.', time: 'O(n^2) worst case', space: 'O(n)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ValidParenthesesScene run={run} step={step} />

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

export default function ValidParenthesesVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>A closer only needs the newest unmatched opener, so the stack top is the only value that has to be checked.</p>
    </>}
    />
  )
}
