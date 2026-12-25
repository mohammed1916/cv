import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import Problem1908View from "./Problem1908View";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import OverviewVisual from './OverviewVisual';

const definition = {
  number: "1908",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "A JSON list of heap sizes, e.g. [1,2,3]",
  url: "https://leetcode.com/problems/game-of-nim/",
  complexity: "O(h) time for h heaps and O(1) space. The visualization shows up to 6 heaps of size up to 15 so each XOR step fits on screen.",
  question: "Decide whether the first player wins a game in which players alternately remove any positive number of stones from one heap.",
  approaches: [
    { name: "XOR of heap sizes", intuition: "The first player wins exactly when the XOR of all heap sizes is nonzero.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Balanced", input: "[1,2,3]" },
    { label: "Winning", input: "[1,2]" },
    { label: "Single heap", input: "[7]" },
  { label: 'Empty heap', input: "[0]" },
  { label: 'Equal heaps', input: "[4,4,4,4]" },
  { label: 'Largest heaps', input: "[15,15,15,15,15,15]" },
  { label: 'Long run: six heaps', input: "[4,13,12,6,13,8]" },
  ],
};

const renderVisualStep = ({ run, step }) => <Problem1908View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1908() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
