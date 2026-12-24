import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "2818",
  phases: [
    { id: "setup", label: "Setup", description: "Prepare the arrays." },
    { id: "score", label: "Prime scores", description: "Count distinct prime factors." },
    { id: "left", label: "Left bound", description: "Nearest left index with score at least as large." },
    { id: "right", label: "Right bound", description: "Nearest right index with strictly larger score." },
    { id: "order", label: "Order", description: "Sort by value, largest first." },
    { id: "pick", label: "Spend operations", description: "Multiply by each value up to its win count." },
    { id: "result", label: "Result", description: "Report the maximum score." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "nums and k (e.g. {\"nums\": [8,3,9,3,8], \"k\": 2})",
  url: "https://leetcode.com/problems/apply-operations-to-maximize-score/",
  complexity: "O(n sqrt(max) + n log n) time and O(n) space. The visualization caps n at 50 items.",
  question: "Apply a limited number of operations to maximize a score built from products of prime-based scores of chosen elements.",
  approaches: [
    { name: "Greedy by largest values with prime scores", intuition: "Compute each element's prime score, sort the values, and multiply the largest eligible values as many times as allowed.", time: "O(n sqrt(max) + n log n)", space: "O(n)" },
    { name: "Exhaustive over element choices", intuition: "Try every combination of operations on elements to find the best score.", time: "exponential", space: "O(n)" },
  ],
  examples: [
    { label: "Example 1", input: "{\"nums\": [8, 3, 9, 3, 8], \"k\": 2}" },
    { label: "Example 2", input: "{\"nums\": [19, 12, 14, 6, 10, 18], \"k\": 3}" },
    { label: "Single element", input: "{\"nums\":[5],\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4,4],\"k\":10}" },
    { label: "Largest k for three values", input: "{\"nums\":[1,2,3],\"k\":6}" },
    { label: "Long run: 50 seeded values", input: "{\"nums\":[50452,95697,54410,36559,18480,42813,56582,72347,17772,46633,49570,15975,37928,72821,31294,36371,29444,98593,6234,1823,28864,6413,99830,38699,700,30265,6802,30135,7544,52005,86222,28451,82996,36177,98250,39023,62224,17149,80902,96539,15852,63433,54210,85703,89160,96565,59582,71347,77828,38465],\"k\":600}" },
  ],
};

// Per-index working columns; a dash marks a value the algorithm has not computed yet.
function BoundsTable({ values, table }) {
  const cell = { padding: "4px 8px", borderBottom: "1px solid var(--surface2)", color: "var(--text)" }
  const show = v => (v === null || v === undefined ? "-" : String(v))
  const headers = ["index", "value", "prime score", "left bound", "right bound", "subarrays won"]
  return <table aria-label="Bounds for each index" style={{ borderCollapse: "collapse", width: "100%" }}>
    <thead><tr>{headers.map(h => <th key={h} scope="col" style={{ ...cell, textAlign: "left", borderBottom: "2px solid var(--border, currentColor)" }}>{h}</th>)}</tr></thead>
    <tbody>{values.map((v, i) => <tr key={i}>
      <td style={cell}>{i}</td><td style={cell}>{v}</td>
      <td style={cell}>{show(table.score?.[i])}</td><td style={cell}>{show(table.left[i])}</td>
      <td style={cell}>{show(table.right[i] === values.length ? "n" : table.right[i])}</td><td style={cell}>{show(table.count[i])}</td>
    </tr>)}</tbody>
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
        <BoundsTable values={step.values} table={step.table} />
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

export default function Problem2818Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.detail}</p>}
    />
  );
}
