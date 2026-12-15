import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json';
import ClearingGridView from "./ClearingGridView";
import { buildTrace, parseInput, code, python } from './algorithm.js';

const definition = {
  phases: [
    { id: "start", label: "Start", description: "The full grid, nothing cleared yet." },
    { id: "expand", label: "Expand", description: "Take the oldest state and try each remaining one." },
    { id: "queue", label: "Queue", description: "A new cleared state joins the queue." },
    { id: "seen", label: "Seen", description: "This state was already queued." },
    { id: "done", label: "Result", description: "A state with no ones is the minimum." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with a grid of 0 and 1 rows (e.g. {"grid":[[1,0],[0,1]]})',
  url: "https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/",
  complexity: "O(2^(R+C) * R * C) time and space for an R by C grid, because each state is a pair of cleared row and column sets. The visualization caps the grid at 4 by 4 so every state can be shown.",
  question: "Find the fewest operations needed to remove all ones from a grid, where each operation clears one row or column of ones.",
  approaches: [
    { name: "Breadth-first search over cleared rows and columns", intuition: "Each state is the set of cleared rows and columns as bitmasks; search level by level until no ones remain.", time: "O(2^(m + n) * m * n)", space: "O(2^(m + n))" },
  ],
  examples: [
    { label: "Three by three", input: '{"grid":[[1,0,1],[0,1,0],[1,1,1]]}' },
    { label: "Four by four", input: '{"grid":[[1,1,1,1],[1,0,0,1],[0,1,1,0],[1,0,1,1]]}' },
    { label: 'Single cell', input: '{"grid":[[1]]}' },
    { label: 'Identical rows', input: '{"grid":[[1,0],[1,0]]}' },
    { label: 'No ones', input: '{"grid":[[0,0],[0,0]]}' },
    { label: 'Largest grid, all ones', input: '{"grid":[[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1]]}' },
    { label: 'Long run: 4 by 4 grid', input: '{"grid":[[1,0,0,0],[0,1,1,1],[1,0,1,0],[0,1,1,1]]}' },
  ],
};

const renderVisualStep = ({ run, step }) => <ClearingGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RemoveAllOnesWithFlips() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
