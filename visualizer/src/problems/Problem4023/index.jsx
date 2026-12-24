import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ElevatorLineView from './ElevatorLineView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: "start", label: "Start", description: "Begin at the start floor." },
    { id: "expand", label: "Expand", description: "Grow the interval from this end." },
    { id: "done", label: "Result", description: "Report the cheapest total." },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with start and floors (distinct requested floors), e.g. {\"start\":4,\"floors\":[1,6,9]}",
  url: "https://leetcode.com/problems/elevator-requests-ii/",
  complexity: "O(n^2) interval states with two ends each, where n counts the distinct floors plus the start. The visualization caps floors at 8.",
  question: "Find the cheapest total for covering a set of floors by growing intervals from either end.",
  approaches: [
    { name: "Interval DP over floor ranges", intuition: "Grow intervals from either end and track the cheapest cost for each interval.", time: "O(n^2) interval states", space: "O(n^2)" },
  ],
  examples: [
    { label: "Spread requests", input: "{\"start\":4,\"floors\":[1,6,9]}" },
    { label: "Start inside", input: "{\"start\":2,\"floors\":[2,3,7]}" },
    { label: "Already at the requested floor", input: "{\"start\":1,\"floors\":[1]}" },
    { label: "Duplicate requests collapse", input: "{\"start\":5,\"floors\":[3,3,8,8]}" },
    { label: "Extreme floors", input: "{\"start\":1,\"floors\":[1000,1,500]}" },
    { label: "Long run: eight floors", input: "{\"start\":500,\"floors\":[91,86,242,953,86,122,748,188]}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ElevatorLineView run={run} step={step} />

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

export default function Problem4023() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step ? step.message : 'Press Play to start the trace.'}</p>} />
}
