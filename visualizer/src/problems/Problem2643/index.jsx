import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  phases: [
    { id: "setup", label: "Setup", description: "Start with no best row yet." },
    { id: "row", label: "Row", description: "Move to the next row." },
    { id: "count", label: "Count", description: "Count the ones in this row." },
    { id: "compare", label: "Compare", description: "Compare with the best count so far." },
    { id: "update", label: "Update", description: "Record this row as the new best." },
    { id: "done", label: "Result", description: "Return the best row index and its count." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Binary matrix JSON (e.g. {"mat": [[0,0,0],[0,1,1]]})',
  url: "https://leetcode.com/problems/row-with-maximum-ones/",
  complexity: "O(m * n) time and O(1) extra space for an m x n binary matrix. Both dimensions are at most 100.",
  question: "Given a binary matrix, return the index and count of the row with the most ones, with the smallest index winning ties.",
  approaches: [
    { name: "Count each row", intuition: "Count the ones in each row and keep the first row with the highest count.", time: "O(mn)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: '{"mat": [[0,1],[1,0]]}' },
    { label: "Example 2", input: '{"mat": [[0,0,0],[0,1,1]]}' },
    { label: "Example 3", input: '{"mat": [[0,0],[1,1],[0,0]]}' },
    { label: 'Tie picks the first row', input: '{"mat":[[1,0],[0,1]]}' },
    { label: 'Single cell', input: '{"mat":[[0]]}' },
    { label: 'Widest row: 100 columns', input: '{"mat":[[0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0]]}' },
    { label: 'Long run: 12 by 12 grid', input: '{"mat":[[1,0,0,0,0,0,1,0,0,1,1,0],[1,0,1,1,0,0,0,1,1,0,1,0],[0,1,1,0,1,0,1,1,0,0,0,1],[0,1,0,1,1,0,0,0,1,1,0,1],[1,0,1,0,1,0,1,1,0,1,0,1],[1,0,0,0,1,0,0,0,1,0,1,1],[0,0,0,1,0,0,1,1,0,0,1,1],[0,1,1,0,0,0,0,0,0,1,1,1],[0,1,0,1,0,0,1,1,1,0,0,0],[1,0,0,0,0,0,0,0,0,0,0,0],[1,0,1,1,1,1,1,0,1,1,0,0],[0,1,0,0,1,1,0,1,0,1,1,0]]}' },
  ],
};

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence
            label="Ones counted per row (-1 = not yet counted)"
            length={run.input.mat.length}
            valueAt={index => step.counts[index]}
            active={step.i ?? -1}
            roleAt={index => (index === step.bestRow && step.bestCount >= 0 ? "best" : "")}
          />
          <p>Best so far: row {step.bestRow} with {step.bestCount} ones</p>
        </>
      )

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function RowWithMaximumOnes() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  );
}
