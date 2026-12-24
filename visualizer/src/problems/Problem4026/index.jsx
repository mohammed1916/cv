import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import StationGapView from './StationGapView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: "earliest", label: "Early", description: "Place this worker as early as possible." },
    { id: "latest", label: "Late", description: "Place this worker as late as possible." },
    { id: "pair", label: "Pair", description: "Measure the gap for this pair." },
    { id: "skip", label: "Skipped", description: "The pair cannot be ordered." },
    { id: "done", label: "Result", description: "Report the widest gap." },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with workers and stations (lowercase strings), e.g. {\"workers\":\"abb\",\"stations\":\"abacbb\"}",
  url: "https://leetcode.com/problems/maximum-gap-between-stations/",
  complexity: "O(n + m) time for n workers and m stations, using greedy scans.",
  question: "Place each worker as early and as late as possible at stations, and measure the gap for each pair.",
  approaches: [
    { name: "Greedy earliest and latest scans", intuition: "Place each worker at its earliest and latest feasible position and measure the pair gaps.", time: "O(n + m)", space: "O(n + m)" },
  ],
  examples: [
    { label: "Repeated letter", input: "{\"workers\":\"abb\",\"stations\":\"abacbb\"}" },
    { label: "Offset start", input: "{\"workers\":\"ab\",\"stations\":\"cabab\"}" },
    { label: "One worker, one station", input: "{\"workers\":\"a\",\"stations\":\"a\"}" },
    { label: "Equal letters", input: "{\"workers\":\"aa\",\"stations\":\"aaa\"}" },
    { label: "Longest strings", input: "{\"workers\":\"abcdefgh\",\"stations\":\"abcdefghzzzzzzzz\"}" },
    { label: "Long run: 8 workers, 16 stations", input: "{\"workers\":\"ababccab\",\"stations\":\"ababccabbbbaaaaa\"}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <StationGapView run={run} step={step} />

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

export default function Problem4026() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step ? step.message : 'Press Play to start the trace.'}</p>} />
}
