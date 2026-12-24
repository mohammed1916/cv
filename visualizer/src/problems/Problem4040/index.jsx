import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SubsetCostView from "./SubsetCostView";
import { code, python, parseInput, buildTrace, pythonLineMap, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4040",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'Input JSON, e.g. {"nums":[3,7],"sum":6}',
  url: "https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/",
  complexity: "O(n * sum * V) time, where V is the number of distinct reachable values per element (at most 14 x 14 combinations, deduplicated), and O(sum) extra space. The note's bounds are checked on parse (length up to 100, values up to 500, sum up to 5000); the visualization caps the array at 6 values and the sum at 24.",
  question: "Each value can be doubled or halved at a cost; find the cheapest subset that reaches the target sum.",
  approaches: [
    { name: "Sum table DP", intuition: "Keep a table of the cheapest cost for each reachable sum, element by element.", time: "O(n x sum x V)", space: "O(sum)" },
  ],
  examples: [
    { label: "[3,7] sum 6 gives 1", input: JSON.stringify({ nums: [3, 7], sum: 6 }) },
    { label: "[5,5] sum 10 gives 0", input: JSON.stringify({ nums: [5, 5], sum: 10 }) },
    { label: "[1,2] sum 7 gives -1", input: JSON.stringify({ nums: [1, 2], sum: 7 }) },
    { label: "One value", input: "{\"nums\":[1],\"sum\":1}" },
    { label: "Equal values", input: "{\"nums\":[5,5,5,5],\"sum\":10}" },
    { label: "Largest visual sum", input: "{\"nums\":[12,12],\"sum\":24}" },
    { label: "Long run: six values", input: "{\"nums\":[1,5,4,1,5,3],\"sum\":20}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SubsetCostView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem4040Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Answer: ${run.answer}.` : ""}
        </p>
      )}
    />
  );
}
