import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: "setup", label: "Setup", description: "Start with no groups." },
    { id: "scan", label: "Visit", description: "Visit the next 1-indexed position." },
    { id: "reduce", label: "Reduce", description: "Divide out square factors to get the group key." },
    { id: "group", label: "Group", description: "Add the value to its group sum." },
    { id: "done", label: "Result", description: "Report the largest group sum." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "nums (JSON object with nums, 1 to 30 positive integers)",
  url: "https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/",
  complexity: "O(n * sqrt(n)) time and O(n) space for n values. The visualization caps the array at 30 elements.",
  question: "Choose a complete subset of indices, where every pair multiplies to a perfect square, and maximize the sum of the chosen values.",
  approaches: [
    { name: "Group indices by square-free part", intuition: "Two indices form a complete pair exactly when they share the same square-free part, so sum each group.", time: "O(n sqrt(n))", space: "O(n)" },
    { name: "Check every subset", intuition: "Try subsets and check each pair.", time: "exponential", space: "O(n)" },
  ],
  examples: [
    { label: "Example", input: '{"nums":[8,7,3,5,7,2,4,9]}' },
    { label: "Single element", input: "{\"nums\":[5]}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4,4]}" },
    { label: "Largest allowed values", input: "{\"nums\":[1000000000,1,1000000000,1]}" },
    { label: "Long run: 30 elements", input: "{\"nums\":[346,873,455,609,811,571,972,670,451,1000,360,670,391,988,478,480,36,815,933,612,416,358,607,480,5,729,258,982,253,882]}" },
  ],
};

const cell = { padding: "4px 8px", borderBottom: "1px solid var(--surface2)", color: "var(--text)", textAlign: "left" };

// The group key of a 1-indexed position is its square-free part: divide out every square factor.
function squareFreePart(i) {
  let key = i;
  for (let d = 2; d * d <= key; d += 1) while (key % (d * d) === 0) key /= d * d;
  return key;
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="nums (1-indexed positions)"
            length={run.input.nums.length}
            valueAt={(i) => run.input.nums[i]}
            indexOffset={1}
            active={step.index > 0 ? step.index - 1 : -1}
            roleAt={(i) => (step.index > 0 && step.key !== null && i === step.index - 1 ? "group" : "")}
          />
          <table aria-label="Group key of each visited position" style={{ borderCollapse: "collapse" }}>
            <thead><tr>{["position", "value", "group key (square-free part)", "group sum so far"].map((h) => <th key={h} scope="col" style={{ ...cell, borderBottom: "2px solid var(--border, currentColor)" }}>{h}</th>)}</tr></thead>
            <tbody>{run.input.nums.slice(0, step.index > 0 ? step.index : run.input.nums.length).map((v, i) => {
              const pos = i + 1;
              const key = squareFreePart(pos);
              const sum = step.groups.find((g) => g.key === key)?.sum ?? "-";
              return <tr key={pos} data-current={pos === step.index} style={{ background: pos === step.index ? "var(--surface2)" : "transparent" }}>
                <td style={cell}>{pos}</td><td style={cell}>{v}</td><td style={cell}>{key}</td><td style={cell}>{sum}</td>
              </tr>;
            })}</tbody>
          </table>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumElementSumCompleteSubset() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>Groups so far: {step.groups.length === 0 ? "none" : step.groups.map((g) => `key ${g.key} sum ${g.sum}`).join(", ")}.</p>
        </>
      )}
    />
  );
}
