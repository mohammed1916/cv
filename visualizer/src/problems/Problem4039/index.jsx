import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DecodeSplitView from "./DecodeSplitView";
import { code, python, parseInput, buildTrace, pythonLineMap, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4039",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Encoded array JSON, e.g. [421]",
  url: "https://leetcode.com/problems/sum-of-decoded-numbers/",
  complexity: "O(n * log y) time and O(1) extra space: each value needs about log2(y) squaring steps, with BigInt arithmetic so products stay exact. The note's bounds (n up to 100000, values below 10^15, x and y below 10^9) are checked on parse; the visualization caps the array at 8 values.",
  question: "Split each code by its width digit into x and y, then add x raised to the power y, modulo 1000000007.",
  approaches: [
    { name: "Repeated squaring", intuition: "Compute the modular power by binary exponentiation, with BigInt arithmetic.", time: "O(n log y)", space: "O(1)" },
  ],
  examples: [
    { label: "One value", input: "[4831]" },
    { label: "Two values", input: "[52401, 9362]" },
    { label: "Smallest encoding", input: "[111]" },
    { label: "Equal encodings", input: "[4831,4831]" },
    { label: "Largest encoding", input: "[999999999999997]" },
    { label: "Long run: eight encodings", input: "[9079446064,86317217955,57308156995,98735555885,8780046805,68344414925,62573839715,75997807005]" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <DecodeSplitView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem4039Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Answer: ${run.answer}.` : ""}
        </p>
      )}
    />
  );
}
