import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import SwitcherView from "./SwitcherView";
import { template } from "./templates";
import edgeCaseData from "./edgeCaseData.json";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "3237",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with windows and activations (e.g. {"windows":4,"activations":[2,1,2,3]})',
  url: "https://leetcode.com/problems/alt-and-tab-simulation/",
  complexity: "O(n * m) time for n windows and m activations, because each activation searches and moves within a list of n windows. The visualization caps windows at 10 and activations at 30. Windows start as 1 to n in order, since the source gives no starting list.",
  question: "Simulate Alt and Tab window switching, moving each activated window to the front and reporting the order after each activation.",
  approaches: [
    { name: "Move-to-front list", intuition: "Keep windows from most to least recent, and each activation moves that window to the front.", time: "O(n * m)", space: "O(n)" },
  ],
  examples: [
    { label: "Repeat and switch", input: '{"windows":4,"activations":[2,1,2,3]}' },
    { label: "Single window", input: '{"windows":1,"activations":[1,1]}' },
    { label: "Cycle", input: '{"windows":3,"activations":[3,2,1]}' },
    { label: 'One window, repeated', input: '{"windows":1,"activations":[1,1]}' },
    { label: 'No activations', input: '{"windows":3,"activations":[]}' },
    { label: 'Every window once', input: '{"windows":10,"activations":[1,2,3,4,5,6,7,8,9,10]}' },
    { label: 'Long run: 30 activations', input: '{"windows":10,"activations":[2,5,5,10,3,5,6,4,4,4,5,6,2,9,7,5,7,2,9,7,4,3,9,9,7,7,7,1,4,4]}' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <SwitcherView run={run} step={step} />;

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

export default function AltAndTabSimulation() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Final order: ${run.result.join(", ")}.` : ""}
        </p>
      )}
    />
  );
}

