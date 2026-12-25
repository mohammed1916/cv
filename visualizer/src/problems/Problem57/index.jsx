import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/insert-interval.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InsertIntervalScene from './InsertIntervalScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '57',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: {"intervals": [...], "newInterval": [start, end]}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ intervals: example.intervals, newInterval: example.newInterval }) })),
  complexity: 'Time is O(n) for n existing intervals, because each one is visited once. Space is O(n) for the result.',
  question: 'Given non-overlapping intervals sorted by start, insert a new interval and merge any groups that overlap it. Return the sorted, non-overlapping result.',
  approaches: [
    { name: 'Single pass with three zones', intuition: 'Keep intervals that end before the new one, absorb those that overlap it, and once an interval starts after the new one ends, append the rest unchanged.', time: 'O(n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <InsertIntervalScene run={run} step={step} />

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

export default function InsertIntervalVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

