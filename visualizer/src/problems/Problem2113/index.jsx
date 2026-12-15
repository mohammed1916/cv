import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import ElementsAfterRemovalView from "./ElementsAfterRemovalView";
import { buildTrace, parseInput, code, python } from "./algorithm.js";

const definition = {
  phases: [
    { id: "start", label: "Start", description: "The array is nums at time 0." },
    { id: "remove", label: "Remove", description: "The leftmost element leaves the array each second." },
    { id: "empty", label: "Empty", description: "Every element has left the array." },
    { id: "restore", label: "Restore", description: "Removed elements return in their original order." },
    { id: "query", label: "Query", description: "Reduce the time to its place in the cycle and read the index." },
    { id: "done", label: "Answers", description: "Every query has an answer." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums and queries (e.g. {"nums":[7,3,9],"queries":[[1,0]]})',
  url: "https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/",
  complexity: "O(n + q) time and O(n) space for n elements and q queries, using the cycle length 2n. Restored elements are appended in their removal order, so the array after k restores is nums[0..k-1]. Time 0 is nums. The visualization caps nums at 10 values and queries at 8.",
  question: "Simulate a sequence of queries that either removes the first element or appends a previously removed element, and report the element at a given index after each query.",
  approaches: [
    { name: "Cycle positions", intuition: "Lay out the original array and its restored copies as one cycle of length 2n, so each query becomes a position lookup in that cycle.", time: "O(n + q)", space: "O(n)" },
  ],
  examples: [
    { label: "Cycle walk", input: '{"nums":[4,8,15,16,23,42],"queries":[[0,2],[5,0],[7,4],[12,1],[20,5]]}' },
    { label: "Short cycle", input: '{"nums":[7,3,9],"queries":[[1,0],[2,1],[4,2],[6,0]]}' }, { label: "Single number", input: "{\"nums\":[5],\"queries\":[[0,0]]}" }, { label: "Equal values", input: "{\"nums\":[3,3,3],\"queries\":[[2,1]]}" }, { label: "Largest values", input: "{\"nums\":[99,99,99,99,99,99,99,99,99,99],\"queries\":[[60,9],[0,0]]}" }, { label: "Long run: 8 queries", input: "{\"nums\":[37,79,76,67,91,20,57,66,58,24],\"queries\":[[23,5],[54,1],[54,1],[42,4],[38,7],[13,0],[55,5],[25,7]]}" },
  ],
};

const renderVisualStep = ({ run, step }) => <ElementsAfterRemovalView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ElementsInArrayAfterRemovingAndReplacing() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run && step.phase === "done" ? `Answers: ${run.result.join(", ")}.` : ""}
        </p>
      )}
    />
  );
}
