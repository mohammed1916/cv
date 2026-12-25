import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import AnswerRangeBar from "../../components/shared/AnswerRangeBar";
import HullLinesView from "./HullLinesView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "3221",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Array of non-negative integers (e.g. [3,0,8,2,6])",
  url: "https://leetcode.com/problems/maximum-array-hopping-score-ii/",
  complexity: "O(n log n) time and O(n) space: each landing index binary searches the hull of earlier lines, and each line enters and leaves the hull at most once. The visualization caps the array at 10 values from 0 to 100; the official limit is larger.",
  question: "Find the maximum hopping score for a larger array, where a hop from i to j scores the value at j times the distance.",
  approaches: [
    { name: "Convex hull of earlier lines", intuition: "Each landing index queries the upper hull of earlier lines by binary search, and each line enters and leaves the hull once.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: "Spread values", input: "[3,0,8,2,6]" },
    { label: "Two values", input: "[5,9]" },
    { label: "Late peak", input: "[1,1,1,20,1]" },
    { label: 'One value', input: '[0]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Boundary values', input: '[100,0,50,50,0,100,1,99,2,98]' },
    { label: 'Long run: 10 values', input: '[35,54,66,27,37,1,8,12,5,35]' },
  ],
};

const renderVisualStep = ({ run, step }) => <>
        <HullLinesView run={run} step={step} />
        {step.lo >= 0 && step.hi >= step.lo && <AnswerRangeBar title="Hull search range (positions on the hull)" min={0} max={Math.max(1, step.hull.length - 1)} low={step.lo} high={step.hi} />}
      </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MaximumArrayHoppingScoreII() {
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
