import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import LinkedListLane from "../../components/shared/LinkedListLane";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "1721",
  phases: [
    { id: "locate", label: "Locate", description: "Place the first pointer k nodes from the start." },
    { id: "scan", label: "Scan", description: "Advance the tail to the end so second reaches the k-th node from the end." },
    { id: "swap", label: "Swap", description: "Exchange the two node values." },
    { id: "done", label: "Result", description: "Return the list." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'Input JSON: {"head": [...], "k": 2}',
  url: "https://leetcode.com/problems/swapping-nodes-in-a-linked-list/",
  complexity: "O(n) time and O(1) extra space for n nodes. The visualization caps the list at 30 nodes.",
  question: "Swap the values of the k-th node from the start and the k-th node from the end of a linked list.",
  approaches: [
    { name: "Two pointers", intuition: "Find the k-th node from the front, then move a second pointer from the front to the k-th node from the end.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: JSON.stringify({ head: [1, 2, 3, 4, 5], k: 2 }) },
    { label: "Example 2", input: JSON.stringify({ head: [7, 9, 6, 6, 7, 8, 3, 0, 9, 5], k: 5 }) },
    { label: "Example 3", input: JSON.stringify({ head: [1], k: 1 }) },
    { label: "Example 4", input: JSON.stringify({ head: [1, 2], k: 1 }) },
  { label: 'Single node, k = 1', input: '{"head":[5],"k":1}' },
  { label: 'Equal values swapped', input: '{"head":[5,5],"k":2}' },
  { label: 'Largest values', input: '{"head":[100,0,100,0],"k":1}' },
  { label: 'Long run: 30 nodes', input: '{"head":[91,38,20,37,37,43,16,34,0,45,66,30,79,97,96,67,28,47,24,80,89,17,87,66,5,62,42,75,21,53],"k":12}' },
  ],
};

const renderVisualStep = ({ run, step }) => {
        const values = step.values;
        const nodes = values.map((value, id) => ({ id, value }));
        const pointers = [
          { label: "first", id: step.first, tone: "primary" },
          { label: "tail", id: step.tail, tone: "secondary" },
          { label: "second", id: step.second, tone: "primary" },
        ].filter(pointer => pointer.id !== null && pointer.id !== undefined);
        const roles = step.phase === "swap" || step.phase === "done" ? {} : { [step.tail]: "active" };
        if (step.second !== null && step.phase !== "done") roles[step.second] = "match";
        return <LinkedListLane title={`Linked list (k = ${run.input.k})`} nodes={nodes} pointers={pointers} roles={roles} />;
      }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SwappingNodesVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{`Values at this step: [${step.values.join(", ")}]`}</p>}
    />
  );
}
