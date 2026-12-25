import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import HopScoreView from "./HopScoreView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "3205",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Array of non-negative integers (e.g. [4,1,6,2,5])",
  url: "https://leetcode.com/problems/maximum-array-hopping-score-i/",
  complexity: "O(n^2) time and O(n) space: each landing index tries every earlier index. The visualization caps the array at 10 values from 0 to 100.",
  question: "Find the maximum hopping score from index zero to the last index, where a hop from i to j scores the value at j times the distance.",
  approaches: [
    { name: "Dynamic programming over landing index", intuition: "The best score ending at each index is the best of all earlier landing indices plus the hop score.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: "Five values", input: "[4,1,6,2,5]" },
    { label: "Single index", input: "[7]" },
    { label: "Spike in the middle", input: "[0,9,0,3]" },
    { label: 'One value zero', input: '[0]' },
    { label: 'Equal values tie', input: '[5,5,5,5]' },
    { label: 'Extremes alternate', input: '[100,0,100,0,100,0,100,0,100,0]' },
    { label: 'Long run: 10 values', input: '[50,59,88,56,51,56,59,88,80,35]' },
  ],
};

const renderVisualStep = ({ run, step }) => <HopScoreView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MaximumArrayHoppingScoreI() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Final answer: ${run.result}.` : ""}
        </p>
      )}
    />
  );
}
