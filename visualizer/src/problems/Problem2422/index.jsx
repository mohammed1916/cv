import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import EndMergeView from "./EndMergeView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";

const definition = {
  number: "2422",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Array of positive integers (e.g. [4,3,2,1,2,3,1])",
  url: "https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/description/",
  complexity: "O(n) time and O(1) extra space for n values. The visualization caps the array at 12 values of at most 100.",
  question: "Find the fewest merge operations that turn an array into a palindrome, where a merge replaces two adjacent values with their sum.",
  approaches: [
    { name: "Two pointers", intuition: "Compare the ends and merge the smaller side, moving the pointers inward.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Example", input: "[4,3,2,1,2,3,1]" },
    { label: "Already palindrome", input: "[1,2,1]" },
    { label: "Two values", input: "[1,2]" },
    { label: 'Single value', input: '[7]' },
    { label: 'Equal values', input: '[5,5,5,5]' },
    { label: 'Largest values', input: '[100,1,100,1,100,1,100,1,100,1,100,1]' },
    { label: 'Long run: 12 items', input: '[12,92,70,48,55,30,14,86,31,57,54,82]' },
  ],
};

const renderVisualStep = ({ run, step }) => <EndMergeView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MergeOperationsPalindrome() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          Two pointers grow a left group and a right group from the ends. When the groups are equal they match and move inward. Otherwise the smaller group must merge with its neighbour, since merging is the only way to grow it.
          {run ? ` Final answer: ${run.result} operation${run.result === 1 ? "" : "s"}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
