import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import Problem1842View from "./Problem1842View";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "1842",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "A palindromic digit string, e.g. 1221",
  url: "https://leetcode.com/problems/next-palindrome-using-same-digits/",
  complexity: "O(n) time and O(n) space for a digit string of length n. The visualization shows at most 10 digits so each swap and reversal stays visible.",
  question: "Find the smallest number larger than a given digit string that is a palindrome built from the same digits.",
  approaches: [
    { name: "Next permutation of the left half", intuition: "Take the left half of the digits, find the next larger arrangement with the next-permutation step, then mirror it.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Even length", input: "1221" },
    { label: "Odd length", input: "12321" },
    { label: "No larger", input: "11" },
  { label: 'Single digit', input: "7" },
  { label: 'All zeros', input: "0000" },
  { label: 'Ten digits, largest', input: "9999999999" },
  { label: 'Long run: 10 digits', input: "6806336086" },
  ],
};

const renderVisualStep = ({ run, step }) => <Problem1842View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1842() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
