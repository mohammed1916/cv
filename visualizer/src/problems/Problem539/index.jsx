import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/minimum-time-difference.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import DayClockScene from './DayClockScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '539',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Time points as a JSON array of "HH:MM" strings',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.timePoints) })),
  complexity: 'Time is O(n log n) because of the sort, where n is the number of time points. Space is O(n) for the minute values.',
  question: 'Given clock times in HH:MM form, find the smallest difference in minutes between any two of them, treating the clock as circular across midnight.',
  approaches: [
    { name: 'Sort the minutes and compare neighbours', intuition: 'Once the times are sorted, the closest pair is always adjacent. Add one more candidate for the gap that wraps from the last time through midnight to the first.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <DayClockScene run={run} step={step} />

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

export default function MinimumTimeDifferenceVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Convert each time to minutes after midnight, sort them, and compare neighbours, including the wrap-around from the last time back to the first."}</p></>} />
}
