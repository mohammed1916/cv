import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: 3206,
  phases: [
    { id: "setup", label: "Setup", description: "Read the circle size and start the count." },
    { id: "scan", label: "Window", description: "Look at a tile and its two neighbours." },
    { id: "check", label: "Check", description: "Test whether the middle tile alternates." },
    { id: "done", label: "Result", description: "Return the number of alternating groups." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON: {"colors": [0,1,0,0,1]}',
  url: "https://leetcode.com/problems/alternating-groups-i/",
  complexity: "O(n) time and O(1) extra space for n tiles on the circle. The visualization caps n at 100.",
  question: "Count alternating groups of tiles on a circle, where a group is a run of tiles whose neighbouring colours differ.",
  approaches: [
    { name: "Circular scan of colour changes", intuition: "Walk around the circle once and count the windows where every neighbouring pair differs.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: '{"colors":[1,1,1]}' },
    { label: "Example 2", input: '{"colors":[0,1,0,0,1]}' },
    { label: 'Three reds', input: '{"colors":[0,0,0]}' },
    { label: 'Red, red, blue', input: '{"colors":[0,0,1]}' },
    { label: 'Alternating at maximum length', input: '{"colors":[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1]}' },
    { label: 'Long run: 100 colors', input: '{"colors":[1,1,1,0,1,1,1,1,1,0,0,1,0,0,0,1,1,1,1,0,0,0,0,1,1,1,0,1,1,0,0,1,1,1,1,0,1,0,0,0,0,1,0,0,1,1,0,1,0,1,0,1,1,0,1,0,1,1,1,1,0,0,1,0,1,1,1,1,0,1,0,0,0,1,0,0,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,0,1,0,1,0,1,0,0,1]}' },
  ],
};

const renderVisualStep = ({ run, step }) => (
        <>
          <IndexedSequence label="Tiles on the circle" length={run.input.colors.length}
            valueAt={i => (run.input.colors[i] === 1 ? "B" : "R")}
            active={step.index} roleAt={i => (i === step.index ? "active" : i === step.window[0] ? "l" : i === step.window[2] ? "r" : step.window.includes(i) ? "window" : "")} />
          <p>Alternating groups so far: {step.count}</p>
        </>
      );

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function AlternatingGroupsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
