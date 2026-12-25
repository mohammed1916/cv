import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import AdjacentOrView from "./AdjacentOrView";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const phases = [
  { id: "start", label: "Read", description: "Read the values and size the answer." },
  { id: "pair", label: "Pair", description: "Take the next pair of neighbours." },
  { id: "or", label: "OR", description: "Write the bitwise OR of the pair." },
  { id: "done", label: "Result", description: "Report every adjacent OR." },
];

const definition = {
  number: "3173",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "List of integers (e.g. [1,2,3,4])",
  url: "https://leetcode.com/problems/bitwise-or-of-adjacent-elements/",
  complexity: "O(n) time and O(n) output space for n values, since each neighbour pair is OR-ed once. The visualization accepts up to 12 values from 0 to 1023; the bounds shown are this visualization's own limits.",
  question: "Build an array whose entries are the bitwise OR of each neighbouring pair of values.",
  approaches: [
    { name: "Pairwise OR scan", intuition: "Each neighbouring pair is combined once, giving one fewer output value than the input.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Four values", input: "[1,2,3,4]" },
    { label: "Zero in the middle", input: "[8,0,5]" },
    { label: "Single value", input: "[6]" },
    { label: "Single zero", input: "[0]" },
    { label: "Largest values", input: "[1023, 1023]" },
    { label: "Long run: 12 values", input: "[5, 900, 33, 512, 1023, 7, 256, 64, 0, 777, 128, 300]" },
  ],
};

const renderVisualStep = ({ run, step }) => <AdjacentOrView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function BitwiseOrAdjacentVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run }) => (
        <p>
          Each answer entry only looks at one neighbouring pair, so every position is computed once. For this input the answer is [{run.result.join(", ")}].
        </p>
      )}
    />
  );
}
