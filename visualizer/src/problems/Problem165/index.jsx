import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/compare-version-numbers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import CompareVersionNumbersScene from './CompareVersionNumbersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '165',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object {"version1": "...", "version2": "..."}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ version1: example.version1, version2: example.version2 }),
  })),
  complexity: 'Time is O(m + n) for the lengths of the two strings. Space is O(m + n) for the split revisions.',
  intuition: 'We do this step and repeat it until one revision differs or both lists run out. Missing revisions count as 0.',
  question: 'Given two dot-separated version strings, return −1 if the first is smaller, 1 if it is larger, and 0 if they are equal. Missing revisions count as 0.',
  approaches: [
    { name: 'Split and compare revision by revision', intuition: 'Read both revision lists in step, use 0 past the end of the shorter one, and stop at the first revision that differs.', time: 'O(m + n)', space: 'O(m + n)' },
  ],
}

const renderVisual = ({ run, step }) => <CompareVersionNumbersScene run={run} step={step} />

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

export default function CompareVersionNumbersVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Split both versions on the dots, compare the numeric parts in order, and treat a missing part as zero."}</p></>} />
}
