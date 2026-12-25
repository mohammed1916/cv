import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import SearchView from './SearchView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2187',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with time and totalTrips, e.g. {"time":[2,5],"totalTrips":4}',
  url: 'https://leetcode.com/problems/minimum-time-to-complete-trips/',
  complexity: 'O(n log(max time)) time for n buses with a binary search on the answer, and O(1) extra space. The page caps buses at 6, times at 9 and trips at 30.',
  question: "Find the smallest time in which buses can complete at least a required number of trips.",
  approaches: [
    { name: "Binary search on time", intuition: "Trips completed by time T are monotone in T, so binary search the smallest T that completes enough trips.", time: "O(n log(max time))", space: "O(1)" },
  ],
  // Authored example inputs for this visualizer only.
  examples: [
    { label: 'Single bus', input: '{"time":[3],"totalTrips":4}' },
    { label: 'Fast bus with a slow partner', input: '{"time":[1,8],"totalTrips":5}' },
    { label: 'Equal buses', input: '{"time":[2,2,2],"totalTrips":6}' },
    { label: 'Slow bus waits', input: '{"time":[2,9],"totalTrips":5}' },
    { label: 'Upper bound is not tight', input: '{"time":[6,8],"totalTrips":5}' },
    { label: 'Largest times and trips', input: '{"time":[9,9,9,9,9,9],"totalTrips":30}' },
    { label: 'Long run: six buses', input: '{"time":[5,3,9,6,7,1],"totalTrips":30}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SearchView run={run} step={step} />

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

export default function Problem2187Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
