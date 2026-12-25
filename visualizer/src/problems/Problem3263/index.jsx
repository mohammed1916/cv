import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import DoublyListWalkView from "./DoublyListWalkView";
import { template } from "./templates";
import edgeCaseData from "./edgeCaseData.json";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const definition = {
  number: "3263",
  phases: [
    { id: "start", label: "Head", description: "Begin at the head of the list." },
    { id: "check", label: "Check", description: "Is there still a node under the cursor?" },
    { id: "append", label: "Append", description: "Copy the current value to the output." },
    { id: "advance", label: "Next", description: "Follow the next pointer." },
    { id: "done", label: "Result", description: "Return the values in forward order." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON array of values in list order (e.g. [4,1,7,3])",
  url: "https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/",
  complexity: "O(n) time and O(n) space for the output array. The visualization accepts up to 10 nodes.",
  question: "Convert a doubly linked list into an array, reading the values in order from the head.",
  approaches: [
    { name: "Walk to the head, then forward", intuition: "Follow the previous pointers back to the head, then follow the next pointers to collect the values.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Four nodes", input: "[4,1,7,3]" },
    { label: "Negative values", input: "[-2,0,5]" },
    { label: "Single node", input: "[9]" },
    { label: "Empty list", input: "[]" },
    { label: 'Single zero', input: '[0]' },
    { label: 'Two equal values', input: '[5,5]' },
    { label: 'Ten values at the limit', input: '[-99,99,0,-99,99,0,5,5,-1,1]' },
    { label: 'Long run: ten generated values', input: '[37,-75,53,49,-32,46,-85,6,11,-66]' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <DoublyListWalkView run={run} step={step} />;

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true; } catch { return false; }
});
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === "requirements"),
  strategy: usableCases.filter(item => item.origin === "strategy"),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined;

export default function ConvertDoublyLinkedListToArrayI() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Output length: ${run.result.length}.` : ""}
        </p>
      )}
    />
  );
}
