import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RotationCostView from "./RotationCostView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4028",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with s (lowercase letters)',
  url: "https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-ii/",
  complexity: "O(n^2) time and O(n) extra space: each of the n rotations is priced over n/2 mirror pairs. Letter steps on one position never need to be split, because the cost of matching a pair is the smaller of the two forward distances around the alphabet.",
  question: "For each rotation, price every mirrored letter pair by the shorter walk around the alphabet and keep the cheapest total.",
  approaches: [
    { name: "Try each rotation with alphabet distance", intuition: "Price each mirror pair by the shorter alphabet walk, for every rotation.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: "Three letters", input: '{"s":"abc"}' },
    { label: "Two letters", input: '{"s":"ab"}' },
    { label: "Wrap around", input: '{"s":"xyz"}' },
    { label: "One letter", input: "{\"s\":\"a\"}" },
    { label: "Equal letters", input: "{\"s\":\"mmmm\"}" },
    { label: "Longest repeated letters", input: "{\"s\":\"zzzzzzzzzzzz\"}" },
    { label: "Long run: 12 letters", input: "{\"s\":\"cngkybiezwsg\"}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <RotationCostView run={run} step={step} />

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

export default function Problem4028Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <p>
          {step.message} Each mirror pair is matched by advancing the letters either forward from the left one or forward from the right one, whichever is shorter.
        </p>
      )}
    />
  );
}
