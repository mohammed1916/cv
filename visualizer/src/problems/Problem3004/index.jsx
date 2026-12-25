import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SubtreeColorView from "./SubtreeColorView";
import { code, python, parseInput, buildTrace } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const phases = [
  { id: "start", label: "Setup", description: "Build the adjacency list from the edges." },
  { id: "enter", label: "Enter", description: "Start the subtree of this node." },
  { id: "descend", label: "Descend", description: "Visit one child first." },
  { id: "merge", label: "Merge", description: "Fold a child's size and colour check into its parent." },
  { id: "leave", label: "Leave", description: "Decide whether this whole subtree is one colour." },
  { id: "done", label: "Result", description: "Report the largest monochrome subtree." },
];

const definition = {
  number: "3004",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with colors (one integer per node) and edges (n - 1 pairs of node numbers)',
  url: "https://leetcode.com/problems/maximum-subtree-of-the-same-color/",
  complexity: "O(n) time and O(n) space for n nodes: one depth-first pass that carries each subtree's size and single-colour flag up to its parent. The visualization caps the tree at 10 nodes.",
  question: "Find the largest subtree in which every node has the same color.",
  approaches: [
    { name: "DFS merging same-color children", intuition: "Compute each subtree's largest same-colored subtree while merging children of the same color.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Root subtree is one colour", input: '{"colors":[3,3,3,3],"edges":[[0,1],[1,2],[1,3]]}' },
    { label: "Inner subtree wins", input: '{"colors":[2,2,2,1,2,2],"edges":[[0,1],[0,2],[1,3],[1,4],[2,5]]}' },
    { label: "Single node tree", input: '{"colors":[5],"edges":[]}' },
    { label: "Two nodes, same colour", input: '{"colors":[2,2],"edges":[[0,1]]}' },
    { label: "Path with no inner match", input: '{"colors":[1,2,3],"edges":[[0,1],[1,2]]}' },
    { label: "Ten nodes, all colour nine", input: '{"colors":[9,9,9,9,9,9,9,9,9,9],"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]}' },
    { label: "Long run: 10 nodes", input: '{"colors":[7,3,9,6,8,4,2,6,6,6],"edges":[[0,1],[1,2],[2,3],[0,4],[2,5],[5,6],[2,7],[4,8],[7,9]]}' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <SubtreeColorView run={run} step={step} />

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function Problem3004Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => (
        <p>{step.message}</p>
      )}
    />
  );
}
