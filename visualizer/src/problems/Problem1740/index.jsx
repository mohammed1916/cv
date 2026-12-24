import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import Problem1740View from "./Problem1740View";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "1740",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with root (level-order list), p and q, e.g. {"root":[3,5,1,6,2,0,8,null,null,7,4],"p":7,"q":1}',
  url: "https://leetcode.com/problems/find-distance-in-a-binary-tree/",
  complexity: "O(n) time and O(n) space for n nodes. The visualization caps the tree at 15 nodes.",
  question: "Return the number of edges between two values in a binary tree.",
  approaches: [
    { name: "Depth and lowest common ancestor", intuition: "Find the lowest common ancestor, then use depth(p) + depth(q) - 2 * depth(lca).", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Siblings", input: '{"root":[3,5,1,6,2,0,8,null,null,7,4],"p":7,"q":4}' },
    { label: "Across the root", input: '{"root":[3,5,1,6,2,0,8,null,null,7,4],"p":7,"q":1}' },
    { label: "Same node", input: '{"root":[3,5,1,6,2,0,8,null,null,7,4],"p":6,"q":6}' },
  { label: 'Single node', input: '{"root":[5],"p":5,"q":5}' },
  { label: 'Root and child', input: '{"root":[1,2],"p":1,"q":2}' },
  { label: 'Left chain under the root', input: '{"root":[1,2,3,4],"p":4,"q":3}' },
  { label: 'Long run: 15 nodes', input: '{"root":[12,10,7,9,14,8,4,5,3,6,11,0,2,1,13],"p":1,"q":5}' },
  ],
};

const renderVisualStep = ({ run, step }) => <Problem1740View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1740() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
