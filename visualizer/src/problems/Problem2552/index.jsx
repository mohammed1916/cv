import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import RecurrenceGrid from "../../components/shared/RecurrenceGrid";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2552",
  phases: [
    { id: "setup", label: "Setup", description: "Start the total at zero." },
    { id: "scan", label: "Pairs", description: "Check each middle pair (j, k)." },
    { id: "compute", label: "Count", description: "Multiply left and right choices for valid pairs." },
    { id: "result", label: "Result", description: "Return the total." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "JSON object with key nums, a permutation of 1..n (e.g. {\"nums\": [1, 3, 2, 4, 5]})",
  url: "https://leetcode.com/problems/count-increasing-quadruplets/",
  complexity: "O(n^3) in this visualization for n up to 12; the standard solution is O(n^2) with a Fenwick tree (LeetCode allows n up to 4000).",
  question: "Count quadruples of indices with increasing values in the required order.",
  approaches: [
    { name: "Triple loop", intuition: "Check every quadruple of indices directly.", time: "O(n^3)", space: "O(1)" },
    { name: "Fenwick tree for middle pairs", intuition: "For each middle pair, count the matching outer values with a Fenwick tree.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: "Example 1", input: "{\"nums\": [1, 3, 2, 4, 5]}" },
    { label: "Example 2", input: "{\"nums\": [1, 2, 3, 4]}" },
    { label: 'Reverse of four', input: '{"nums":[4,3,2,1]}' },
    { label: 'Reverse of twelve', input: '{"nums":[12,11,10,9,8,7,6,5,4,3,2,1]}' },
    { label: 'Long run: random twelve', input: '{"nums":[5,2,3,4,10,9,6,8,1,11,12,7]}' },
  ],
};

const cellText = value => Array.isArray(value) ? `{${value.join(", ")}}` : value === null || value === undefined ? "–" : String(value);

const renderVisualStep = ({ run, step }) => <RecurrenceGrid
      rowLabels={run.rowLabels} columnLabels={run.columnLabels}
      row={step.row} column={step.column} label="DP table"
      valueAt={(r, c) => cellText(step.table[r][c])}
      roleAt={(r, c) => r === step.row && c === step.column ? "current" : step.table[r][c] !== null ? "filled" : ""} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2552() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderVisualStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
