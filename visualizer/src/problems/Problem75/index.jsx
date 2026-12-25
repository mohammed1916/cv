import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/sort-colors.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SortColorsScene from './SortColorsScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '75',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Values (JSON array of 0, 1 and 2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) with a single pass; each element is inspected once and swaps are O(1). Space is O(1) because the array is partitioned in place.',
  question: 'Given an array whose values are 0, 1 or 2, sort it in place so equal values are adjacent and ordered 0, 1, 2, without using a library sort.',
  approaches: [
    { name: 'Counting pass', intuition: 'Count each value, then rewrite the array in three runs. Simple, but it needs two passes over the array.', time: 'O(n)', space: 'O(1)' },
    { name: 'Three-region partition', intuition: 'Keep lo, mid and hi boundaries. Each inspected value is placed into its region by at most one swap, so one pass finishes the job.', time: 'O(n)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <SortColorsScene run={run} step={step} />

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

export default function SortColorsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

