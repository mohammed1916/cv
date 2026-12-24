import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import BinaryToggleTreeView from "./BinaryToggleTreeView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2445",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with n and queries (e.g. {"n":5,"queries":[1,2]})',
  url: "https://leetcode.com/problems/number-of-nodes-with-value-one/description/",
  complexity: "O(n + q) time and O(n) space for n nodes and q queries, using the parent rule 2i and 2i+1. The visualization caps n at 31 and q at 10.",
  question: "Nodes start at zero and some queries flip a whole subtree; report how many nodes end with the value one.",
  approaches: [
    { name: "Euler tour with lazy flips", intuition: "Flatten the tree so each subtree is a contiguous range, then apply each flip as a range update.", time: "O(n + q) in this visual", space: "O(n)" },
  ],
  examples: [
    { label: "Example", input: '{"n":5,"queries":[1,2]}' },
    { label: "Repeat", input: '{"n":7,"queries":[2,2,3]}' },
    { label: 'Single node', input: '{"n":1,"queries":[1]}' },
    { label: 'No queries', input: '{"n":4,"queries":[]}' },
    { label: 'Largest n', input: '{"n":31,"queries":[31,1,16]}' },
    { label: 'Long run: 10 queries', input: '{"n":27,"queries":[21,16,27,8,11,12,26,6,15,14]}' },
  ],
};

const renderVisualStep = ({ run, step }) => <BinaryToggleTreeView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberNodesValueOne() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          A query toggles its subtree. Instead of toggling many nodes, each query marks only its own node. A node's value is then the XOR of marks on itself and its ancestors, which a single top-down pass computes.
          {run ? ` Final answer: ${run.result} node${run.result === 1 ? "" : "s"} with value one.` : ""} {step.message}
        </p>
      )}
    />
  );
}
