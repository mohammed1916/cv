import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import PrefixPieceView from "./PrefixPieceView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2464",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Array of integers (e.g. [3,5,6])",
  url: "https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/description/",
  complexity: "O(n^2) gcd checks for n values, with O(n) space for the prefix table. The visualization caps the array at 12 values of 1 to 30.",
  question: "Split an array into the fewest contiguous pieces where each piece's first and last values have a gcd greater than one.",
  approaches: [
    { name: "Dynamic programming over prefixes", intuition: "Let each prefix's best split depend on earlier cut points whose end pairs pass the gcd test.", time: "O(n^2) gcd checks", space: "O(n)" },
  ],
  examples: [
    { label: "Example", input: "[3,5,6]" },
    { label: "Singletons", input: "[2,3,5]" },
    { label: "Impossible", input: "[1,2]" },
    { label: "Split", input: "[2,6,3,4,3]" },
    { label: 'Single value', input: '[7]' },
    { label: 'Equal values', input: '[6,6,6,6]' },
    { label: 'Largest values', input: '[30,1,30,1,30,1,30,1,30,1,30,1]' },
    { label: 'Long run: 12 values', input: '[1,30,20,26,16,17,16,25,28,22,27,11]' },
  ],
};

const renderVisualStep = ({ run, step }) => <PrefixPieceView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumSubarraysValidSplit() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          The table dp[k] holds the fewest valid pieces that cover the first k values. A piece is valid only when its two end values share a factor above one, so each new prefix tries every start point for its last piece.
          {run ? ` Final answer: ${run.result}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
