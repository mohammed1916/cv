import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import BalanceGridView from "./BalanceGridView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2510",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Binary grid (e.g. [[0,1,0,0],[0,1,0,0],[1,0,1,0]])",
  url: "https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/",
  complexity: "O(m * n * B) time for B possible balances, O(m * n * B) space. The visualization caps the grid at 6 x 6;",
  question: "Check whether a path from the top-left to the bottom-right of a grid has equal numbers of zeros and ones.",
  approaches: [
    { name: "Reachable balance sets", intuition: "Track the set of reachable balances of zeros minus ones at each cell.", time: "O(m * n * B)", space: "O(m * n * B)" },
  ],
  examples: [
    { label: "Example", input: "[[0,1,0,0],[0,1,0,0],[1,0,1,0]]" },
    { label: "No balance", input: "[[0,0,0],[0,0,0]]" },
    { label: "Single cell", input: "[[0]]" },
    { label: 'Single row', input: '[[1,0,1]]' },
    { label: 'All ones', input: '[[1,1],[1,1]]' },
    { label: 'Largest grid, all ones', input: '[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]]' },
    { label: 'Long run: 6 by 6 grid', input: '[[0,1,0,1,1,1],[0,1,1,1,1,1],[1,0,0,1,0,0],[1,1,1,0,1,1],[1,1,0,1,1,0],[1,1,1,0,1,0]]' },
  ],
};

const renderVisualStep = ({ run, step }) => <BalanceGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EqualZerosOnesPath() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ run, step }) => (
        <p>
          Each cell stores every balance (zeros minus ones) that some right-and-down path can reach it with. Adding the cell's own value shifts each balance by one. The answer is yes when balance zero reaches the bottom-right corner.
          {run ? ` Final answer: ${run.result ? "yes" : "no"}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
