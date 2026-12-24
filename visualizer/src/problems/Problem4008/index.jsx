import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import StrengthSearchView from './StrengthSearchView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: "start", label: "Start", description: "Set the search bounds." },
    { id: "probe", label: "Probe", description: "Test one starting strength." },
    { id: "monster", label: "Monster", description: "Compare current strength with the monster." },
    { id: "fail", label: "Defeated?", description: "This monster cannot be defeated." },
    { id: "narrow", label: "Narrow", description: "Shrink the search interval." },
    { id: "done", label: "Result", description: "Report the least strength." },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with strengths and boosts ([left, right, value] triples), e.g. {\"strengths\":[4,2,6],\"boosts\":[[0,1,3]]}",
  url: "https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/",
  complexity: "O(n * m * log S) time for n monsters, m boost ranges and strength sum S. The visualization caps n at 8.",
  question: "Find the smallest starting strength that defeats every monster in order, using boost ranges along the way.",
  approaches: [
    { name: "Binary search on strength", intuition: "Probe starting strengths by bisection and simulate each monster fight.", time: "O(n x m x log S)", space: "O(n + m)" },
  ],
  examples: [
    { label: "One boosted range", input: "{\"strengths\":[4,2,6],\"boosts\":[[0,1,3]]}" },
    { label: "Large first monster", input: "{\"strengths\":[10,1,1],\"boosts\":[[1,2,2]]}" },
    { label: "Single monster", input: '{"strengths":[5],"boosts":[]}' },
    { label: "Equal strengths", input: '{"strengths":[3,3,3],"boosts":[[0,2,3]]}' },
    { label: "Maximum strengths and boosts", input: '{"strengths":[30,30,30,30,30,30,30,30],"boosts":[[0,7,20],[3,3,20],[7,7,1],[0,0,1],[2,5,20]]}' },
    { label: "Long run: 8 monsters", input: '{"strengths":[24,25,4,1,18,14,29,18],"boosts":[[6,7,17],[6,6,10],[6,6,4],[6,6,18],[6,6,12]]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <StrengthSearchView run={run} step={step} />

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

export default function Problem4008() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step ? step.message : 'Press Play to start the trace.'}</p>} />
}
