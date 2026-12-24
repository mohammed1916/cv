import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import FencePairView from './FencePairView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: "start", label: "Start", description: "Count the originals and list candidates." },
    { id: "candidate", label: "Candidate", description: "Count singles and pairs for one height." },
    { id: "done", label: "Result", description: "Report the best height." },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with heights, e.g. {\"heights\":[4,1,3,3,2]}",
  url: "https://leetcode.com/problems/widest-possible-fence/",
  complexity: "O(c * n) time for c candidate heights and n originals; the visualization caps n at 8.",
  question: "Choose the candidate height that gives the best count of singles and pairs among the original items.",
  approaches: [
    { name: "Candidate scan with counting", intuition: "For each candidate height, count singles and pairs from the originals and keep the best.", time: "O(c x n)", space: "O(n)" },
  ],
  examples: [
    { label: "Mixed heights", input: "{\"heights\":[4,1,3,3,2]}" },
    { label: "Equal heights", input: "{\"heights\":[2,2,2,2]}" },
    { label: "Paired heights", input: "{\"heights\":[1,1,2,2]}" },
    { label: "Single height", input: '{"heights":[9]}' },
    { label: "Equal maximum heights", input: '{"heights":[1000,1000,1000,1000,1000,1000,1000,1000]}' },
    { label: "Alternating extremes", input: '{"heights":[1000,1,1000,1,1000,1,1000,1]}' },
    { label: "Long run: 8 heights", input: '{"heights":[789,729,446,993,915,700,510,665]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <FencePairView run={run} step={step} />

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

export default function Problem4007() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step ? step.message : 'Press Play to start the trace.'}</p>} />
}
