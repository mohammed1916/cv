import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import { getExamples } from "../../config/examplesRegistry";
import CopyRandomStory from "./CopyRandomStory";
import { code, python, parseInput, buildTrace, pythonLineMap } from "./algorithm";
import "./CopyListRandomVisualizer.css";

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Build the list of original nodes." },
    { id: "interleave", label: "Interleave", description: "Insert a copy after each original node." },
    { id: "random", label: "Random", description: "Point each copy's random pointer at the matching copy." },
    { id: "decouple", label: "Decouple", description: "Split the interleaved list back apart." },
    { id: "copy", label: "Copy", description: "Create a copy node." },
    { id: "link", label: "Link", description: "Link the copy's pointers." },
    { id: "done", label: "Result", description: "Return the copied list." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Pairs (JSON object, e.g. {\"pairs\": [[7,null],[13,0]]})",
  url: "https://leetcode.com/problems/copy-list-with-random-pointer/",
  complexity: "O(n) time and O(1) extra space for n nodes, excluding the copy. The visualization caps the list at 30 nodes.",
  question: "Copy a linked list where each node also has a random pointer.",
  intuition: "Splice each clone right after its original, so every clone can find its random target through the original's random pointer. Then split the two lists apart.",
  approaches: [
    { name: "Hash map of copies", intuition: "Create copies in one pass and link next and random pointers through the map.", time: "O(n)", space: "O(n)" },
    { name: "Interleaved copies", intuition: "Insert each copy after its original, then wire random pointers without extra memory.", time: "O(n)", space: "O(1)" },
  ],
  examples: getExamples("copy-list-with-random-pointer").map(({ label, nodes }) => ({ label, input: JSON.stringify({ pairs: nodes.map(node => [node.val, node.random ?? null]) }) })),
};

export default function CopyListRandomVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => (
        <CopyRandomStory story={run} step={step} stepIndex={Math.max(0, run.frames.indexOf(step))} />
      )}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
