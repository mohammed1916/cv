import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import ArgumentCounterView from "./ArgumentCounterView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "2703",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with args; null stands for an explicit undefined (e.g. {"args":[1,null,"x"]})',
  url: "https://leetcode.com/problems/return-length-of-arguments-passed/",
  complexity: "O(k) time for k arguments and O(1) extra space for the count. The visualization caps args at 10 entries; the page keeps args short for teaching.",
  question: "Write a function that returns how many arguments were passed to it.",
  approaches: [
    { name: "Count the arguments", intuition: "Use the rest parameter or the arguments length to count the inputs.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: "Example", input: '{"args":[1,null,"x"]}' },
    { label: "No arguments", input: '{"args":[]}' },
    { label: 'Single argument', input: '{"args":[0]}' },
    { label: 'Only undefined values', input: '{"args":[null,null,null]}' },
    { label: 'Equal values', input: '{"args":[7,7,7]}' },
    { label: 'Long run: 10 arguments', input: '{"args":[1,"x",null,2,3,null,"y",4,5,6]}' },
  ],
};

const renderVisual = ({ run, step }) => <ArgumentCounterView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2703Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
