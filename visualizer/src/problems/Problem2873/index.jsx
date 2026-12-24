import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: "setup", label: "Setup", description: "Start the three running values at 0." },
    { id: "scan", label: "Scan", description: "Visit the next value as the last index k." },
    { id: "answer", label: "Answer", description: "Combine the best difference with the current value." },
    { id: "diff", label: "Difference", description: "Update the best (nums[i] - nums[j]) seen so far." },
    { id: "prefix", label: "Prefix", description: "Update the largest value seen so far." },
    { id: "done", label: "Result", description: "Report the best triplet value." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "nums (JSON object with nums, 3 to 30 integers)",
  url: "https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/",
  complexity: "O(n) time and O(1) space. The visualization caps the array at 30 elements.",
  question: "Find the largest value of (nums[i] minus nums[j]) times nums[k] for indices i less than j less than k, or 0 if all are negative.",
  approaches: [
    { name: "Single pass with running best values", intuition: "Keep the best prefix value and the best difference so far; each new value can complete the triplet.", time: "O(n)", space: "O(1)" },
    { name: "Check every triplet", intuition: "Try each triplet of indices.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: '{"nums":[12,6,1,2,7]}' },
    { label: "Example 2", input: '{"nums":[1,10,3,4,19]}' },
    { label: "Smallest length", input: "{\"nums\":[1,1,1]}" },
    { label: "Equal values", input: "{\"nums\":[5,5,5,5]}" },
    { label: "Largest value at the ends", input: "{\"nums\":[1000000,1,1000000]}" },
    { label: "Long run: 30 values", input: "{\"nums\":[349507,870485,986401,15887,141636,795129,713120,747495,46357,631320,350514,202930,136166,457146,989300,606331,719785,982171,216462,365710,17762,548955,978837,268327,296071,588688,850018,419223,160855,671540]}" },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="nums"
            length={run.input.nums.length}
            valueAt={(i) => run.input.nums[i]}
            active={step.cursor}
            roleAt={(i) => (step.cursor >= 0 && i < step.cursor ? "seen" : "")}
          />
          <table aria-label="Largest value before each index" style={{ borderCollapse: "collapse", width: "100%", color: "var(--text)" }}>
            <thead><tr>{["index j", "value", "largest before j", "best difference so far"].map((h) => <th key={h} scope="col" style={{ textAlign: "left", padding: "4px 8px", borderBottom: "2px solid var(--border, currentColor)" }}>{h}</th>)}</tr></thead>
            <tbody>{run.input.nums.slice(0, step.cursor >= 0 ? step.cursor + 1 : 0).map((v, j) => {
              const before = j === 0 ? "-" : Math.max(...run.input.nums.slice(0, j));
              return <tr key={j} data-current={j === step.cursor} style={{ background: j === step.cursor ? "var(--surface2)" : "transparent" }}>
                <td style={{ padding: "4px 8px" }}>{j}</td><td style={{ padding: "4px 8px" }}>{v}</td><td style={{ padding: "4px 8px" }}>{before}</td>
                <td style={{ padding: "4px 8px" }}>{j === step.cursor ? step.bestDiff : ""}</td>
              </tr>;
            })}</tbody>
          </table>
          <p style={{ color: "var(--text)" }}>Answer {step.answer}. Best difference {step.bestDiff}. Best prefix {step.bestPrefix}.</p>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumValueOrderedTripletI() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
