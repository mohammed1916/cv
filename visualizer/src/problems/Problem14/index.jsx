import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/longest-common-prefix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestCommonPrefixScene from './LongestCommonPrefixScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '14',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with a strs array',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ strs: example.strs }),
  })),
  complexity: 'Time is O(S) for S total characters in the input, because each character is compared at most once. Space is O(1) beyond the returned prefix.',
  question: 'Given a list of lowercase words, return the longest prefix that every word starts with, or an empty string when none exists.',
  approaches: [
    { name: 'Horizontal scanning', intuition: 'Walk down the first word one column at a time. Stop at the first column where some word is too short or holds a different letter.', time: 'O(S)', space: 'O(1)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <LongestCommonPrefixScene run={run} step={step} />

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

export default function LongestCommonPrefixVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The prefix can never be longer than the first string, so the scan walks down it and stops at the first column that fails.</p>
  </>}
    />
  )
}
