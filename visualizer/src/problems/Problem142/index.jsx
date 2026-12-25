import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import { getExamplesOr } from "../../config/examplesRegistry";
import Cycle2Story from "./Cycle2Story";
import { code, python, parseInput, buildTrace, pythonLineMap } from "./algorithm";
import "./LinkedListCycleIIVisualizer.css";

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Start the two pointers at the head." },
    { id: "phase1", label: "Phase 1", description: "Detect whether the pointers meet inside the cycle." },
    { id: "phase2", label: "Phase 2", description: "Restart one pointer at the head and find the entry." },
    { id: "done", label: "Result", description: "Report the cycle entry node." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'Values | pos (e.g. "[3, 2, 0, -4] | pos = 1")',
  url: "https://leetcode.com/problems/linked-list-cycle-ii/",
  complexity: "O(n) time and O(1) extra space for n nodes. The visualization caps the list at 40 nodes; the official limit is 10,000.",
  question: "Find the node where a linked list cycle begins.",
  approaches: [
    { name: "Fast and slow then reset", intuition: "After the meeting point, a pointer from the head meets the slow pointer at the cycle start.", time: "O(n)", space: "O(1)" },
    { name: "Visited set", intuition: "Return the first node seen twice.", time: "O(n)", space: "O(n)" },
  ],
  examples: getExamplesOr("linked-list-cycle-ii", []).map((example) => ({
    label: example.label,
    input: example.input ?? JSON.stringify(example.values ?? { nodes: example.nodes, pos: example.pos }),
  })),
};

export default function LinkedListCycleIIVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <Cycle2Story story={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
