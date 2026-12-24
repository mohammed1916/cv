import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import TreeGroupsView from "./TreeGroupsView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4018",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with groups (one label per node) and edges ([u, v] pairs)',
  url: "https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/",
  complexity: "O(n * g) time for n nodes and g distinct groups, using one count table per node. The visualization caps the tree at 12 nodes; the official bounds are not verified in this draft.",
  question: "Sum, over every tree edge, the same-group pairs of nodes that the edge separates.",
  approaches: [
    { name: "Subtree group counts", intuition: "For each node, count group sizes below it, and add each edge's charges.", time: "O(n x g)", space: "O(n x g)" },
  ],
  examples: [
    { label: "Path of five", input: '{"groups":[1,2,1,2,1],"edges":[[0,1],[1,2],[2,3],[3,4]]}' },
    { label: "Star of one group", input: '{"groups":[3,3,3,3],"edges":[[0,1],[0,2],[0,3]]}' },
    { label: "No repeated group", input: '{"groups":[1,2,3,4],"edges":[[0,1],[1,2],[2,3]]}' },
    { label: "Single node", input: "{\"groups\":[7],\"edges\":[]}" },
    { label: "Equal labels in a star", input: "{\"groups\":[3,3,3],\"edges\":[[0,1],[0,2]]}" },
    { label: "Largest and smallest labels", input: "{\"groups\":[9,1,9,1],\"edges\":[[0,1],[1,2],[2,3]]}" },
    { label: "Two nodes, reversed edge", input: "{\"groups\":[2,5],\"edges\":[[1,0]]}" },
    { label: "Long run: 12 nodes", input: "{\"groups\":[1,6,3,5,3,2,2,2,4,4,8,6],\"edges\":[[0,1],[1,2],[0,3],[0,4],[1,5],[1,6],[6,7],[6,8],[6,9],[8,10],[1,11]]}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <TreeGroupsView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem4018Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Running total ${step.answer}.` : ""}
        </p>
      )}
    />
  );
}
