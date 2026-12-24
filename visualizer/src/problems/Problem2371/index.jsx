import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import GridRankView from "./GridRankView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";

const definition = {
  number: "2371",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Grid of distinct integers (e.g. [[5,2],[1,6]])",
  url: "https://leetcode.com/problems/minimize-maximum-value-in-a-grid/description/",
  complexity: "O(mn log(mn)) time for the sort and O(mn) space for an m x n grid. The visualization caps the grid at 6 x 6 with values 1 to 100.",
  question: "Fill a grid with distinct values, respecting the order of values in each row and column, so that the largest value is as small as possible.",
  approaches: [
    { name: "Sort cells and assign per row and column", intuition: "Assign values from smallest to largest, each cell getting one more than the larger of its row and column maximums.", time: "O(mn log(mn))", space: "O(mn)" },
  ],
  examples: [
    { label: "Example", input: "[[5,2],[1,6]]" },
    { label: "Single row", input: "[[7,3,9]]" },
    { label: 'Single cell', input: '[[42]]' },
    { label: 'Single column', input: '[[4],[9],[1]]' },
    { label: 'Largest 6 by 6 grid', input: '[[100,99,98,97,96,95],[94,93,92,91,90,89],[88,87,86,85,84,83],[82,81,80,79,78,77],[76,75,74,73,72,71],[70,69,68,67,66,65]]' },
    { label: 'Long run: 6 by 6 grid', input: '[[63,60,91,23,27,48],[93,46,66,99,68,30],[56,13,42,69,2,26],[5,10,74,25,88,97],[96,89,72,31,57,18],[38,51,54,33,17,64]]' },
  ],
};

const renderVisualStep = ({ run, step }) => <GridRankView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeMaximumValueInGrid() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          Smaller original values are placed first. Each cell takes one more than the larger of its row's and column's current maximum, which keeps every row and column strictly ordered.
          {run ? ` The largest assigned value is ${run.best}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
