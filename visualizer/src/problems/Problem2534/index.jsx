import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import DoorTimelineView from "./DoorTimelineView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2534",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with arrival (arrival times) and state (0 enter, 1 exit) per person',
  url: "https://leetcode.com/problems/time-taken-to-cross-the-door/description/",
  complexity: "O(T * n) time for T simulated seconds and n people, O(n) space. The visualization caps people at 10 and arrival times at 0 to 20;",
  question: "People cross a door one at a time under a queueing rule, and you need each person's crossing time.",
  approaches: [
    { name: "Second-by-second simulation", intuition: "Step through the seconds, letting the door serve the next eligible person each time.", time: "O(T * n)", space: "O(n)" },
  ],
  examples: [
    { label: "Example", input: '{"arrival":[0,1,1],"state":[0,1,0]}' },
    { label: "Idle gap", input: '{"arrival":[0,3,3],"state":[1,0,1]}' },
    { label: 'Single person', input: '{"arrival":[5],"state":[0]}' },
    { label: 'Same arrival time', input: '{"arrival":[2,2,2],"state":[0,1,0]}' },
    { label: 'Ten people, earliest and latest', input: '{"arrival":[0,0,0,0,0,20,20,20,20,20],"state":[1,1,1,1,1,0,0,0,0,0]}' },
    { label: 'Long run: ten people', input: '{"arrival":[0,9,13,16,3,19,2,2,0,3],"state":[1,1,1,0,1,0,0,0,1,0]}' },
  ],
};

const renderVisualStep = ({ run, step }) => <DoorTimelineView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TimeTakenCrossDoor() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ run, step }) => (
        <p>
          The door handles one person per second. When both directions wait, the door keeps its last direction if it was used in the previous second; otherwise exiting goes first. Within a direction the earliest input index goes first.
          {run ? ` Final answer: ${run.result.join(", ")}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
