import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import RecursiveCallTree from "../../components/shared/RecursiveCallTree";
import authoredExamples from "../../config/examples/nqueensii.js";
import { NQueensScene } from "./NQueensIIVisualizer";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";
import "./NQueensIIVisualizer.css";

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Start with an empty board and a count of zero." },
    { id: "check", label: "Check", description: "Test whether the square is attacked by an earlier queen." },
    { id: "skip", label: "Skip", description: "Skip a square that an earlier queen attacks." },
    { id: "place", label: "Place", description: "Place a queen on a safe square and recurse to the next row." },
    { id: "remove", label: "Remove", description: "Take the queen back and try the next column." },
    { id: "solution", label: "Solution", description: "Count a board with a queen in every row." },
    { id: "done", label: "Result", description: "Return the number of distinct solutions." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Board size n from 1 to 6 (e.g. 4)",
  url: "https://leetcode.com/problems/n-queens-ii/",
  complexity: "O(n!) time in the worst case with O(n) set lookups per square, and O(n) extra space for the column and diagonal sets. The visualization accepts n from 1 to 6 and replays at most 12,000 events.",
  question: "Count the distinct ways to place n queens on an n by n board so that no two attack each other.",
  approaches: [
    { name: "Backtracking with column and diagonal sets", intuition: "Place one queen per row, blocking used columns and diagonals, and backtrack when a row has no safe square.", time: "O(n!)", space: "O(n)" },
  ],
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
};

export default function NQueensIIWorkspace() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => (
        <>
          {run.truncated && <p role="status">All solutions are counted. Playback shows the first 12,000 events, then the final count; use a smaller n to inspect every event.</p>}
          <NQueensScene n={run.input} step={step} />
          <section aria-label="Search tree">
            <h3>Search tree</h3>
            <RecursiveCallTree
              nodes={run.tree.slice(0, step.treeCount)}
              activeNodeId={step.nodeId}
              getTitle={node => node.choice}
              getSubtitle={node => node.subtitle}
              emptyLabel="No placements yet."
            />
          </section>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
