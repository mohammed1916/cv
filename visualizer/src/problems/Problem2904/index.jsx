import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2904",
  phases: [
    { id: "setup", label: "Setup", description: "Start an empty best and an empty window." },
    { id: "extend", label: "Extend", description: "Move the right edge forward." },
    { id: "count", label: "Count", description: "Count ones inside the window." },
    { id: "shrink", label: "Shrink", description: "Move the left edge while there are too many ones." },
    { id: "candidate", label: "Compare", description: "Compare the window with the best substring." },
    { id: "done", label: "Result", description: "Report the best substring." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON {"s":"100011001","k":3}',
  url: "https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/",
  complexity: "O(n) time and O(n) space for the best substring. The visualization caps s at 100 characters.",
  question: "Find the shortest binary substring that contains exactly k ones, choosing the lexicographically smallest when lengths tie.",
  approaches: [
    { name: "Sliding window with ones count", intuition: "Grow the window until it has k ones, then shrink from the left while keeping k ones, recording the best substring.", time: "O(n)", space: "O(n)" },
    { name: "Check every substring", intuition: "Try every substring and keep the shortest with exactly k ones.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: "Own: seven bits, k 2", input: '{"s":"0110101","k":2}' },
    { label: "Own: 1100 with k 1", input: '{"s":"1100","k":1}' },
    { label: 'Five bits, k of one', input: '{"s":"01011","k":1}' },
    { label: "Single digit", input: "{\"s\":\"1\",\"k\":1}" },
    { label: "All ones", input: "{\"s\":\"1111\",\"k\":2}" },
    { label: "Longest string, alternating", input: "{\"s\":\"1010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010\",\"k\":100}" },
    { label: "Long run: 100 digits", input: "{\"s\":\"0100110010000100000101101000011010100000011011100110000101000011011100010001011011111111011111010101\",\"k\":37}" },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="s"
            length={run.input.s.length}
            valueAt={(index) => run.input.s[index]}
            active={-1}
            roleAt={(index) => (index === step.left && index === step.right ? "l and r" : index === step.left ? "l" : index === step.right ? "r" : step.right !== null && step.left !== null && index > step.left && index < step.right ? "window" : "")}
          />
          <output aria-label="Window state">
            {`window ${step.left ?? "-"}..${step.right ?? "-"}, ones ${step.ones}, best "${step.best}"`}
          </output>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2904Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  );
}
