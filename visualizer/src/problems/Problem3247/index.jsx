import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import OddSumParityView from "./OddSumParityView";
import { template } from "./templates";
import edgeCaseData from "./edgeCaseData.json";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const definition = {
  number: "3247",
  phases: [
    { id: "start", label: "Start", description: "The empty subsequence is the only starting subset." },
    { id: "decide", label: "Check parity", description: "Decide how the next value changes the parity counts." },
    { id: "update", label: "Update", description: "Apply the parity rule and keep both counts modulo 1000000007." },
    { id: "done", label: "Answer", description: "Report the odd-sum count." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Array of non-negative integers (e.g. [1,2,3])",
  url: "https://leetcode.com/problems/number-of-subsequences-with-odd-sum/",
  complexity: "O(n) time and O(1) extra space: each element updates two counters. The visualization accepts up to 16 values from 0 to 1000 so the trace stays readable.",
  question: "Count the subsets of an array whose element sum is odd.",
  approaches: [
    { name: "Track odd and even subset counts", intuition: "Each new element either leaves every subset as it is or pairs with each one; an odd element swaps the odd and even counts, an even element doubles both.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Mixed parities", input: "[1,2,3]" },
    { label: "All even", input: "[2,4,6]" },
    { label: "Single odd", input: "[7]" },
    { label: 'Single zero', input: '[0]' },
    { label: 'Equal values', input: '[5,5,5,5]' },
    { label: 'Largest allowed values', input: '[1000,0,1000,999,1]' },
    { label: 'Long run: 16 generated values', input: '[819,10,899,375,483,583,839,760,474,734,351,227,992,316,692,220]' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <OddSumParityView run={run} step={step} />;

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true; } catch { return false; }
});
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === "requirements"),
  strategy: usableCases.filter(item => item.origin === "strategy"),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined;

export default function NumberOfSubsequencesWithOddSum() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Final count: ${run.result}.` : ""}
        </p>
      )}
    />
  );
}
