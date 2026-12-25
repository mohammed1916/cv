import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2914",
  phases: [
    { id: "setup", label: "Setup", description: "Start with zero changes." },
    { id: "pair", label: "Pairs", description: "Check each pair of characters that starts at an even index." },
    { id: "result", label: "Result", description: "Report the number of mismatched pairs." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with key s (e.g. {"s": "1001"})',
  url: "https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/",
  complexity: "O(n) time and O(1) extra space for string length n. The visualization caps s at 50 characters.",
  question: "Find the fewest bit flips needed to make a binary string beautiful, meaning each pair of positions forms a valid block.",
  approaches: [
    { name: "Pair scan", intuition: "Process the string in pairs and flip one character in each mismatched pair.", time: "O(n)", space: "O(1)" },
    { name: "Dynamic programming", intuition: "Track the best cost for each choice of pair value.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: '{"s": "1001"}' },
    { label: "Example 2", input: '{"s": "10"}' },
    { label: "Example 3", input: '{"s": "0000"}' },
    { label: "Shortest even length", input: "{\"s\":\"00\"}" },
    { label: "All ones", input: "{\"s\":\"1111\"}" },
    { label: "Longest string, alternating", input: "{\"s\":\"10101010101010101010101010101010101010101010101010\"}" },
    { label: "Long run: 50 digits", input: "{\"s\":\"01010000111000011101010001010110001110011001111000\"}" },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ step }) => <>
      <IndexedSequence label="s" length={step.values.length} valueAt={i => step.values[i]}
        active={step.active} roleAt={i => step.marks[i] || ""} />
      <p>{step.summary}</p>
    </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2914() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
