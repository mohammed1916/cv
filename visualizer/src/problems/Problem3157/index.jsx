import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import TreeLevelView from "./TreeLevelView";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const phases = [
  { id: "start", label: "Root", description: "Put the root in the queue." },
  { id: "level", label: "Level", description: "Count the nodes waiting for this level." },
  { id: "visit", label: "Visit", description: "Add a node's value and queue its children." },
  { id: "best", label: "New best", description: "This level has the smallest sum so far." },
  { id: "keep", label: "Keep", description: "An earlier level still has the smaller sum." },
  { id: "done", label: "Result", description: "Report the level with the minimum sum." },
];

const definition = {
  number: "3157",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Level-order list with null for missing children (e.g. [4,1,9,-6,2,null,3])",
  url: "https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/",
  complexity: "O(n) time and O(w) extra space for n nodes and maximum width w. The visualization accepts up to 31 entries and values from -100000 to 100000; the limits shown are this visualization's own.",
  question: "In a binary tree, find the level whose node values sum to the smallest total, with ties going to the smaller level.",
  approaches: [
    { name: "Level by level traversal", intuition: "Visit the tree one level at a time, sum each level, and keep the first level with the smallest sum.", time: "O(n)", space: "O(w)" },
  ],
  examples: [
    { label: "Dip at depth three", input: "[4,1,9,-6,2,null,3]" },
    { label: "Tie at the top", input: "[0,1,-1]" },
    { label: "Single node", input: "[7]" },
    { label: "Right child only", input: "[2,null,3]" },
    { label: "All negative values", input: "[-4,-2,-6,-8,-3,-5,-7]" },
    { label: "Long run: full tree of 31 nodes", input: "[15,7,23,3,11,19,27,1,5,9,13,17,21,25,29,0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30]" },
  ],
};

const renderVisualStep = ({ run, step }) => <TreeLevelView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function LevelWithMinimumSumVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run }) => (
        <p>
          Level sums are compared one level at a time with a strict less-than test, so a tie keeps the earlier level. The answer for this tree is level {run.result}.
        </p>
      )}
    />
  );
}
