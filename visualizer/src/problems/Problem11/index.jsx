import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import PointerRail from "../../components/shared/PointerRail";
import WaterContainerStory from "./WaterContainerStory";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";
import "./ContainerWithMostWaterVisualizer.css";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: "start", label: "Setup", description: "Place the pointers at both ends of the array." },
    { id: "compute", label: "Area", description: "Measure the container between the two pointers." },
    { id: "move", label: "Move", description: "Move the shorter wall inward." },
    { id: "done", label: "Result", description: "Report the largest area found." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Heights array (e.g. [4,1,7,2,6])",
  url: "https://leetcode.com/problems/container-with-most-water/",
  complexity: "O(n) time and O(1) extra space for n heights. The visualization accepts 2 to 50 heights.",
  question: "Choose two vertical lines that, with the x-axis, hold the most water.",
  intuition: "Start with the widest pair. The shorter wall limits the water, so only moving that wall inward can find a taller limit.",
  approaches: [
    { name: "Two pointers from both ends", intuition: "Move the pointer on the shorter side inward, since only a taller side can raise the limit.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Authored: mixed heights", input: "[4,1,7,2,6]" },
    { label: "Authored: tall walls at the ends", input: "[9,2,5,9]" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <PointerRail
            title="Two-pointer lane"
            values={run.input}
            pointers={[
              { id: "left", label: `L ${step.left}`, index: step.left, tone: "info" },
              { id: "right", label: `R ${step.right}`, index: step.right, tone: "warning" },
            ]}
            range={{ start: step.left, end: step.right }}
            note={step.message}
          />
          <WaterContainerStory heights={run.input} step={step} />
        </>
      )

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ContainerWithMostWaterVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
