import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ScoreStripView from './ScoreStripView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Zero points, with the offset set up.' },
    { id: 'total', label: 'Total', description: 'Pick the next total to solve.' },
    { id: 'consider', label: 'Try a run', description: 'Test one run length for this total.' },
    { id: 'improve', label: 'Improve', description: 'This run gives fewer days.' },
    { id: 'done', label: 'Result', description: 'Show the answer and one day sequence.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A whole number n (e.g. 7)',
  url: 'https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/',
  complexity: 'O(n * sqrt(n)) time and O(n) space: each total tries the run lengths whose triangular number fits. The visualization caps n at 60; the official limit is 100000.',
  question: "Find the fewest days needed to score exactly n points, where each run of scoring days is followed by one skip day.",
  approaches: [
    { name: "Triangular runs DP", intuition: "Fill a table of best day counts, trying each run length whose triangular number fits.", time: "O(n x sqrt(n))", space: "O(n)" },
  ],
  examples: [
    { label: 'Two runs', input: '7' },
    { label: 'Small total', input: '2' },
    { label: "Smallest n", input: "1" },
    { label: "Largest n", input: "60" },
    { label: "Middle n", input: "33" },
    { label: "Long run: n = 59", input: "59" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ScoreStripView run={run} step={step} />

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

export default function MinimumDaysToScoreExactlyN() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
