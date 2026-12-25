import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from "./templates";
import { code, python, parseInput, buildTrace } from "./algorithm.js";
import FlipCounterView from "./FlipCounterView";

const definition = {
  number: "3094",
  phases: [
    { id: "start", label: "Setup", description: "Learn the starting count of one bits." },
    { id: "probe", label: "Probe", description: "The count rose: this bit was zero." },
    { id: "set", label: "Set", description: "The count dropped: this bit was one." },
    { id: "done", label: "Result", description: "Return the original number." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Hidden 30-bit integer n as JSON",
  url: "https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/",
  complexity: "O(30) oracle calls and O(1) extra space for a 30-bit number. The oracle mutates the hidden value, so the algorithm uses only the counts it returns.",
  question: "Recover a hidden 30-bit number using only oracle queries that report how many chosen bit positions match across the hidden value.",
  approaches: [
    { name: "Bit by bit from oracle counts", intuition: "Each oracle call reveals one bit position through how the count changes, so each bit is decided from a fixed number of queries.", time: "O(30) oracle calls", space: "O(1)" },
  ],
  examples: [
    { label: "Some bits set", input: "1024" },
    { label: "Every bit set", input: "1073741823" },
    { label: "Zero", input: "0" },
    { label: "Single bit", input: "1" },
    { label: "All bits except the lowest", input: "1073741822" },
    { label: "Alternating bits", input: "715827882" },
    { label: "Long run: 30-bit value", input: "987654321" },
  ],
};

const renderVisualStep = ({ run, step }) => <FlipCounterView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem3094Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
