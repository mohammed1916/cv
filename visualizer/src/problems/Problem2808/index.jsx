import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "2808",
  phases: [
    { id: "setup", label: "Setup", description: "Read the array and its length." },
    { id: "group", label: "Group", description: "Collect the positions of each value." },
    { id: "gap", label: "Gaps", description: "Measure the cyclic gap between consecutive copies." },
    { id: "answer", label: "Best", description: "Keep the best value to spread." },
    { id: "result", label: "Result", description: "Report the minimum seconds." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "nums (e.g. {\"nums\": [1,2,1,2]})",
  url: "https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/",
  complexity: "O(n) time and O(n) space. The visualization caps the array at 50 items.",
  question: "On a circular array, find the fewest seconds needed to make all values equal, where each second every element can take a neighbour's value.",
  approaches: [
    { name: "Per value, measure largest gap", intuition: "For each value, the time is governed by the largest circular gap between its occurrences.", time: "O(n)", space: "O(n)" },
    { name: "Simulate spreading", intuition: "Repeatedly replace each element with a neighbour's value until all match.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: "Example 1", input: "{\"nums\": [1, 2, 1, 2]}" },
    { label: "Example 2", input: "{\"nums\": [2, 1, 3, 3, 2]}" },
    { label: "Example 3", input: "{\"nums\": [5, 5, 5, 5]}" },
    { label: "Single element", input: "{\"nums\":[7]}" },
    { label: "Equal neighbours", input: "{\"nums\":[4,4,2,2]}" },
    { label: "Largest values", input: "{\"nums\":[1000000000,1000000000,1]}" },
    { label: "Long run: 50 seeded values", input: "{\"nums\":[10,7,20,13,14,11,8,5,18,15,16,13,6,19,8,5,18,7,8,17,10,15,12,17,2,3,12,1,6,3,4,1,10,7,8,1,6,19,12,5,18,19,20,17,14,19,20,1,14,3]}" },
  ],
};

// Each distinct value with the indices holding it, in the order the algorithm visits them.
function PositionsTable({ values, focus }) {
  const groups = new Map()
  values.forEach((v, i) => { if (!groups.has(v)) groups.set(v, []); groups.get(v).push(i) })
  const cell = { padding: "4px 8px", borderBottom: "1px solid var(--surface2)", color: "var(--text)" }
  return <table aria-label="Positions of each value" style={{ borderCollapse: "collapse", width: "100%" }}>
    <thead><tr>{["value", "indices (circular)", "gaps between copies"].map(h => <th key={h} scope="col" style={{ ...cell, textAlign: "left", borderBottom: "2px solid var(--border, currentColor)" }}>{h}</th>)}</tr></thead>
    <tbody>{[...groups].map(([v, idx]) => {
      const n = values.length
      const gaps = idx.map((start, k) => (idx[(k + 1) % idx.length] - start + n) % n || n)
      return <tr key={v} data-focus={v === focus} style={{ background: v === focus ? "var(--primary)" : "transparent", color: v === focus ? "#fff" : "var(--text)" }}>
        <td style={cell}>{v}</td><td style={cell}>{idx.join(", ")}</td><td style={cell}>{gaps.join(", ")}</td>
      </tr>
    })}</tbody>
  </table>
}

const renderVisual = ({ step }) => <>
        <IndexedSequence
          label="nums"
          length={step.values.length}
          valueAt={i => String(step.values[i])}
          active={step.active ?? -1}
          roleAt={i => step.roles?.[i] ?? ""}
        />
        <PositionsTable values={step.values} focus={step.focus} />
      </>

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

export default function Problem2808Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.detail}</p>}
    />
  );
}
