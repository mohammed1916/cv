import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DigitBlockView from './DigitBlockView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: "start", label: "Start", description: "Read the position." },
    { id: "short", label: "First block", description: "Block 0 holds the digits 1 to 9." },
    { id: "skip", label: "Skip group", description: "Skip all numbers with this digit count." },
    { id: "group", label: "Group", description: "The position lies in this group." },
    { id: "block", label: "Block", description: "Locate the tens block." },
    { id: "number", label: "Number", description: "Locate the number inside the block." },
    { id: "done", label: "Result", description: "Report the digit." },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with k, the one-based position, e.g. {\"k\":15}",
  url: "https://leetcode.com/problems/k-th-digit-in-infinite-string/",
  complexity: "O(log k) time and O(1) extra space.",
  question: "Find the digit at a given position in the concatenation of all positive integers.",
  approaches: [
    { name: "Skip whole digit-count groups", intuition: "Skip entire groups of numbers by digit count until the position falls inside one number.", time: "O(log k)", space: "O(1)" },
  ],
  examples: [
    { label: "Inside block one", input: "{\"k\":15}" },
    { label: "Early block", input: "{\"k\":1000}" },
    { label: "Larger position", input: "{\"k\":123456}" },
    { label: "First position", input: "{\"k\":1}" },
    { label: "Two-digit start", input: "{\"k\":10}" },
    { label: "Largest position", input: "{\"k\":1000000000000000}" },
    { label: "Long run: 15-digit position", input: "{\"k\":734517298645103}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <DigitBlockView run={run} step={step} />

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

export default function Problem4022() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step ? step.message : 'Press Play to start the trace.'}</p>} />
}
