import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2908",
  phases: [
    { id: "setup", label: "Setup", description: "Start with no mountain found." },
    { id: "peak", label: "Peak", description: "Choose the middle index j." },
    { id: "left", label: "Left", description: "Find the cheapest left partner." },
    { id: "right", label: "Right", description: "Find the cheapest right partner." },
    { id: "record", label: "Record", description: "Keep the smallest mountain sum." },
    { id: "done", label: "Result", description: "Report the best sum or -1." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON {"nums":[8,6,1,5,3]}',
  url: "https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/",
  complexity: "O(n^2) time and O(1) space for this per-peak scan. The visualization caps nums at 50 values.",
  question: "Find the smallest sum of a mountain triplet, where the middle value is larger than both outer values.",
  approaches: [
    { name: "Scan each peak", intuition: "For each middle index, take the smallest value to its left and right that is less than the peak.", time: "O(n^2)", space: "O(1)" },
    { name: "Prefix and suffix minima", intuition: "Precompute the smallest value on each side and combine with each peak.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Example 1", input: '{"nums":[8,6,1,5,3]}' },
    { label: "Example 2", input: '{"nums":[5,4,8,7,10,2]}' },
    { label: "Example 3", input: '{"nums":[6,5,4,3,4,5]}' },
    { label: "Smallest length", input: "{\"nums\":[1,1,1]}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4,4]}" },
    { label: "Maximum length, alternating extremes", input: "{\"nums\":[50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1]}" },
    { label: "Long run: 50 values", input: "{\"nums\":[19,3,48,16,24,49,40,41,43,33,12,9,17,39,50,46,5,26,34,21,11,13,22,39,21,3,42,14,26,14,5,6,35,39,28,49,27,28,33,32,17,7,44,16,16,29,28,1,25,11]}" },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => {
        const peaks = run.frames.filter((f) => f.phase === "right" && f.j !== null && f.j <= (step.j ?? -1));
        return (
          <>
            <IndexedSequence
              label="nums"
              length={run.input.nums.length}
              valueAt={(index) => run.input.nums[index]}
              active={step.j ?? -1}
              roleAt={(index) => (index === step.j ? "peak" : index === step.leftAt ? "left" : index === step.rightAt ? "right" : "")}
            />
            <table aria-label="Cheapest partners for each peak" style={{ borderCollapse: "collapse", color: "var(--text)" }}>
              <thead><tr>{["peak j", "value", "cheapest left", "cheapest right", "sum"].map((h) => <th key={h} scope="col" style={{ padding: "4px 8px", textAlign: "left", borderBottom: "2px solid var(--border, currentColor)" }}>{h}</th>)}</tr></thead>
              <tbody>{peaks.map((f) => (
                <tr key={f.j} data-current={f.j === step.j} style={{ background: f.j === step.j ? "var(--surface2)" : "transparent" }}>
                  <td style={{ padding: "4px 8px" }}>{f.j}</td>
                  <td style={{ padding: "4px 8px" }}>{run.input.nums[f.j]}</td>
                  <td style={{ padding: "4px 8px" }}>{f.leftMin ?? "none"}</td>
                  <td style={{ padding: "4px 8px" }}>{f.rightMin ?? "none"}</td>
                  <td style={{ padding: "4px 8px" }}>{f.leftMin !== null && f.rightMin !== null ? f.leftMin + run.input.nums[f.j] + f.rightMin : "-"}</td>
                </tr>
              ))}</tbody>
            </table>
            <output aria-label="Mountain state" style={{ color: "var(--text)" }}>
              {`peak j = ${step.j ?? "-"}, left min ${step.leftMin ?? "-"}, right min ${step.rightMin ?? "-"}, best ${step.best}`}
            </output>
          </>
        );
      }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2908Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  );
}
