import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RecurrenceGrid from "../../components/shared/RecurrenceGrid";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "2606",
  phases: [
    { id: "setup", label: "Setup", description: "Start with the empty substring." },
    { id: "scan", label: "Read", description: "Read a character and its cost." },
    { id: "compute", label: "Extend", description: "Extend or restart the substring ending here." },
    { id: "result", label: "Result", description: "Return the best cost." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "JSON object with keys s, chars, vals (e.g. {\"s\": \"adaa\", \"chars\": \"d\", \"vals\": [-1000]})",
  url: "https://leetcode.com/problems/find-the-substring-with-maximum-cost/",
  complexity: "O(n) time and O(1) extra space beyond the table, for string length n. The visualization caps s at 50 characters.",
  question: "Given a string, values for letters, and a set of substring costs, find the substring with the maximum total value.",
  approaches: [
    { name: "Kadane-style running maximum", intuition: "Track the best sum of a substring ending at each position, restarting when it becomes negative.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: "{\"s\": \"adaa\", \"chars\": \"d\", \"vals\": [-1000]}" },
    { label: "Example 2", input: "{\"s\": \"abc\", \"chars\": \"abc\", \"vals\": [-1, -1, -1]}" },
    { label: 'Single letter', input: '{"s":"a","chars":"a","vals":[5]}' },
    { label: 'Repeated letter', input: '{"s":"bbbb","chars":"b","vals":[1]}' },
    { label: 'Value limits on four letters', input: '{"s":"zyxw","chars":"zyxw","vals":[1000,-1000,1000,-1000]}' },
    { label: 'Long run: 50 letters', input: '{"s":"poxafejapivuncxgxqvifuzmvajurydybozixerupkdsdwzeti","chars":"aeiou","vals":[3,-2,7,-5,1]}' },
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

export default function Problem2606() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderVisualStep}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
