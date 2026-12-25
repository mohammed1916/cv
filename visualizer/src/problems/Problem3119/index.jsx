import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { code, python, parseInput, buildTrace } from "./algorithm.js";
import RoadRunsView from "./RoadRunsView";

const definition = {
  number: "3119",
  phases: [
    { id: "start", label: "Setup", description: "List the runs of potholes." },
    { id: "full", label: "Whole run", description: "Fix the whole run." },
    { id: "partial", label: "Partial run", description: "Fix part of the next run." },
    { id: "stop", label: "Stop", description: "No longer run fits." },
    { id: "done", label: "Result", description: "Report the total fixed." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Object with road and budget",
  url: "https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/",
  complexity: "O(r log r) time for r runs, dominated by sorting the runs by length, and O(r) extra space. The visualization caps the road at 24 characters and the budget at 60.",
  question: "Given a road with pothole runs and a repair budget, find the most potholes that can be fixed.",
  approaches: [
    { name: "Fill the budget with longest runs first", intuition: "Each run costs its length plus one, so repairing the longest runs first gives the most fixed potholes for the budget.", time: "O(r log r)", space: "O(r)" },
  ],
  examples: [
    { label: "Two runs fixed", input: "{\"road\":\"xx.xxxx.x\",\"budget\":5}" },
    { label: "Partial last run", input: "{\"road\":\"xxxxx.xxxx\",\"budget\":8}" },
    { label: "Nothing affordable", input: "{\"road\":\"xxx\",\"budget\":3}" },
    { label: "Single empty spot", input: "{\"road\":\".\",\"budget\":5}" },
    { label: "Single house, no budget", input: "{\"road\":\"x\",\"budget\":0}" },
    { label: "Longest road, largest budget", input: "{\"road\":\"x.x.x.x.x.x.x.x.x.x.x.x.\",\"budget\":60}" },
    { label: "Long run: 24 cells", input: "{\"road\":\"x.xx..x..xxxx..xxxx..xxx\",\"budget\":20}" },
  ],
};

const renderVisualStep = ({ run, step }) => <RoadRunsView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem3119Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep}
     
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
