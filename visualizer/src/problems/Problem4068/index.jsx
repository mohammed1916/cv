import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MeetingTimelineView from './MeetingTimelineView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '4068',
  phases: [
    { id: 'sort', label: 'Order', description: 'Sort meetings by start time.' },
    { id: 'pool', label: 'Finished', description: 'Add a meeting that ends before this start.' },
    { id: 'extend', label: 'Extend', description: 'Attach this meeting after the best finished one.' },
    { id: 'done', label: 'Result', description: 'Report the largest chain total.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of [start, end, revenue] triples, e.g. [[1, 3, 5], [3, 6, 4]]',
  url: 'https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/',
  complexity: 'O(n log n) time for sorting and the sweep, O(n) space. The visualization caps the input at 12 meetings; the official limit is 100000.',
  question: "Choose non-overlapping meetings to maximise total earnings, where idle gaps between chosen meetings also add to the total.",
  approaches: [
    { name: "Sweep by start time with best-so-far", intuition: "Sort meetings and keep the best total for each finishing time, extending from the latest compatible meeting.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Gap pays', input: '[[1, 2, 10], [3, 4, 2]]' },
    { label: 'Overlap choice', input: '[[0, 4, 6], [2, 9, 8], [9, 12, 3]]' },
    { label: "One meeting", input: "[[0,1,1]]" },
    { label: "Identical meetings", input: "[[0,5,4],[0,5,4]]" },
    { label: "Largest times and revenue", input: "[[0,1000000000,1],[999999999,1000000000,1000000000]]" },
    { label: "Long run: twelve meetings", input: "[[90,920,303],[74,671,658],[913,922,503],[603,715,667],[505,662,926],[640,693,4],[227,363,613],[173,303,399],[437,728,53],[289,321,99],[633,918,802],[579,836,844]]" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MeetingTimelineView run={run} step={step} />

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

export default function MaximizeMeetingEarningsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Maximum earnings: ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
