import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RecurrenceGrid from "../../components/shared/RecurrenceGrid";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "2745",
  phases: [
    { id: "setup", label: "Setup", description: "Start from the empty string." },
    { id: "scan", label: "Visit", description: "Visit the next (AA, BB) count pair." },
    { id: "compute", label: "Extend", description: "Try appending AA, BB and AB blocks." },
    { id: "result", label: "Result", description: "Return the longest length." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "JSON object with keys x, y, z (e.g. {\"x\": 2, \"y\": 5, \"z\": 1})",
  url: "https://leetcode.com/problems/construct-the-longest-new-string/",
  complexity: "O(x * y) states with O(1) transitions here, plus the AB fill; the closed form 2 * (2 * min(x, y) + z) + (2 if x != y else 0) gives the same answer.",
  question: "Given counts of three strings, construct the longest string made of them that avoids three equal letters in a row.",
  approaches: [
    { name: "Greedy alternation", intuition: "Take pairs that alternate between the two blocks and add the third string when it can be placed.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: "{\"x\": 2, \"y\": 5, \"z\": 1}" },
    { label: "Example 2", input: "{\"x\": 3, \"y\": 2, \"z\": 2}" },
    { label: 'Equal counts', input: '{"x":3,"y":3,"z":3}' },
    { label: 'Single pair each', input: '{"x":1,"y":1,"z":1}' },
    { label: 'Largest counts', input: '{"x":50,"y":50,"z":50}' },
    { label: 'Long run: 50, 1, 50', input: '{"x":50,"y":1,"z":50}' },
  ],
};

const cellText = value => Array.isArray(value) ? `{${value.join(", ")}}` : value === null || value === undefined ? "–" : String(value);

const renderVisual = ({ run, step }) => <RecurrenceGrid
      rowLabels={run.rowLabels} columnLabels={run.columnLabels}
      row={step.row} column={step.column} label="DP table"
      valueAt={(r, c) => cellText(step.table[r][c])}
      roleAt={(r, c) => r === step.row && c === step.column ? "current" : step.table[r][c] !== null ? "filled" : ""} />

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2745() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
