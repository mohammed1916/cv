import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import MinimumDepthStory, { MinimumDepthComparison } from "./MinimumDepthStory";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";
import "./Visualizer.css";
import storyGuide from './storyGuide.json'
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Depth counts nodes, including the root." },
    { id: "visit", label: "Visit", description: "Visit a node and check whether it has children." },
    { id: "missing_child", label: "Missing child", description: "A missing child is not a leaf; follow the existing child." },
    { id: "compare", label: "Both children", description: "Explore both children, then compare their routes." },
    { id: "leaf", label: "Leaf", description: "A real leaf ends a route." },
    { id: "return", label: "Return", description: "Return one more than the shorter complete route." },
    { id: "done", label: "Result", description: "Report the shortest root-to-leaf route." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Level-order array (e.g. [4,2,8,null,1,6])",
  url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
  complexity: "O(n) time and O(h) recursion depth for n nodes. The visualization accepts up to 15 entries.",
  question: "How many nodes are on the shortest path from the root down to a leaf?",
  intuition: "Walk down every route. A node with no children ends a route, and a missing child is never a route.",
  approaches: [
    { name: "Recursive minimum depth", intuition: "A node's depth is one more than its shallower child, unless it has only one child.", time: "O(n)", space: "O(h)" },
    { name: "Level-order search", intuition: "Stop at the first level that contains a leaf.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Mixed depths", input: "[4,2,8,null,1,6]" },
    { label: "Single chain", input: "[2,null,3,null,4]" },
    { label: "Balanced", input: "[5,3,8,1,4,7,9]" },
    { label: "Lone root", input: "[7]" },
  ],
};

export default function MinimumDepthOfBinaryTreeWorkspace() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      definition={definition}
      renderVisual={({ run, step }) => <MinimumDepthStory run={run} stepIndex={step.index} />}
      renderReasoning={({ run, step }) => <MinimumDepthComparison run={run} stepIndex={step.index} />}
    />
  );
}
