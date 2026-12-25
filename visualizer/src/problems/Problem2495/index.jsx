import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import EvenEndingsView from "./EvenEndingsView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2495",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Array of positive integers (e.g. [9,6,7,13])",
  url: "https://leetcode.com/problems/number-of-subarrays-having-even-product/description/",
  complexity: "O(n) time and O(1) extra space. The visualization caps the array at 12 values from 1 to 20 to keep the trace short.",
  question: "Count subarrays whose product is even, which means they contain at least one even value.",
  approaches: [
    { name: "Count from each even", intuition: "Each even value at position i is the right end of i plus one starting positions, so add up those counts.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Mixed", input: "[5,8,3,4]" },
    { label: "All odd", input: "[1,3,5]" },
    { label: "Even first", input: "[2,1,1]" },
    { label: 'Single value', input: '[7]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Largest values', input: '[20,19,18,17,16,15,14,13,12,11,10,9]' },
    { label: 'Long run: 12 values', input: '[15,2,3,14,5,11,3,8,5,5,2,6]' },
  ],
};

const renderVisualStep = ({ run, step }) => <EvenEndingsView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberSubarraysEvenProduct() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          A subarray product is even exactly when the subarray contains an even value. Scanning left to right, each index ends the subarrays that start at or before the most recent even value.
          {run ? ` Final answer: ${run.result}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
