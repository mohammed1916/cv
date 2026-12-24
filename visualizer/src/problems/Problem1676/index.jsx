import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import Problem1676View from "./Problem1676View";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "1676",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with root (level-order list) and nodes, e.g. {"root":[9,4,12,2,6,10,15],"nodes":[2,6]}',
  url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/",
  complexity: "O(n) time and O(h) recursion space for n nodes. The visualization caps the tree at 15 nodes and the target list at 6.",
  question: "Given a binary tree and a list of nodes, find their lowest common ancestor.",
  approaches: [
    { name: "Post-order count", intuition: "Recurse and count how many targets sit below each node; the first node covering all of them is the answer.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: "Two targets", input: '{"root":[9,4,12,2,6,10,15],"nodes":[2,6]}' },
    { label: "Three targets", input: '{"root":[9,4,12,2,6,10,15],"nodes":[2,6,10]}' },
    { label: "One target", input: '{"root":[9,4,12,2,6,10,15],"nodes":[15]}' },
    { label: 'One target', input: '{"root":[1],"nodes":[1]}' },
    { label: 'Targets in order', input: '{"root":[2,1,3],"nodes":[3,1]}' },
    { label: 'Six nodes', input: '{"root":[9,4,12,2,6,10,15],"nodes":[2,6,10,15,4,12]}' },
    { label: 'Long run: 15 nodes', input: '{"root":[52,75,44,29,83,8,33,80,16,49,92,56,5,43,13],"nodes":[52,75,44,29,83,8]}' },
  ],
};

const renderVisualStep = ({ run, step }) => <Problem1676View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1676() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
