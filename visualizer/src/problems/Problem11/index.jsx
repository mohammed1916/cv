import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import PointerRail from "../../components/shared/PointerRail";
import WaterContainerStory from "./WaterContainerStory";
import LearningScenes from "./LearningScenes";
import { getLearningSteps } from "./learningSteps";
import storyguide from "./storyGuide.json";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";
import "./ContainerWithMostWaterVisualizer.css";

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

export default function ContainerWithMostWaterVisualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => (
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
      )}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
