import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import PistonTrackView from "./PistonTrackView";
import TotalsStripView from "./TotalsStripView";
import { template } from "./templates";
import edgeCaseData from "./edgeCaseData.json";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const definition = {
  number: "3279",
  phases: [
    { id: "start", label: "Setup", description: "Find the length of one full cycle." },
    { id: "sweep", label: "Sweep", description: "Place every piston at this time and add the positions." },
    { id: "best", label: "New best", description: "This time gives the largest total so far." },
    { id: "done", label: "Result", description: "Report the largest total over one cycle." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with height, positions and directions (e.g. {"height":5,"positions":[1,3,4],"directions":["up","down","up"]})',
  url: "https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/",
  complexity: "O(height * k) time for k pistons, because the synchronized motion repeats every 2 * height integer steps and each step sums k positions. The visualization accepts height up to 20 and up to 8 pistons. Time is treated as integer steps, which covers every breakpoint of this piecewise-linear total.",
  question: "Pistons move up and down in a tube; find the maximum total area occupied at any time.",
  approaches: [
    { name: "Sample integer time steps", intuition: "Because the total area changes linearly between breakpoints, it is enough to sample every integer time in one full cycle and keep the best total.", time: "O(height * k)", space: "O(1)" },
  ],
  examples: [
    { label: "Three pistons", input: '{"height":5,"positions":[1,3,4],"directions":["up","down","up"]}' },
    { label: "Two pistons", input: '{"height":3,"positions":[0,3],"directions":["up","down"]}' },
    { label: "One piston", input: '{"height":4,"positions":[2],"directions":["down"]}' },
    { label: 'Single piston at the floor', input: '{"height":1,"positions":[0],"directions":["up"]}' },
    { label: 'Equal positions tie', input: '{"height":4,"positions":[2,2],"directions":["up","down"]}' },
    { label: 'Largest height and pistons', input: '{"height":20,"positions":[0,20,10,5,15,1,19,7],"directions":["up","down","up","down","up","down","up","down"]}' },
    { label: 'Long run: eight generated pistons', input: '{"height":20,"positions":[10,19,17,9,20,2,3,1],"directions":["up","down","up","down","up","down","up","down"]}' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
  <PistonTrackView run={run} step={step} />
  <TotalsStripView step={step} />
</>;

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

export default function MaximumTotalAreaOccupiedByPistons() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Largest total: ${run.result}.` : ""}
        </p>
      )}
    />
  );
}
