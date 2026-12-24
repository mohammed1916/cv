import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RotationPairsView from "./RotationPairsView";
import { code, python, parseInput, buildTrace, pythonLineMap, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4043",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'Input JSON, e.g. {"s":"aabb","k":2}',
  url: "https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/",
  complexity: "O(n^2) time and O(n) extra space: each of the n rotations is checked in O(n). The note's bounds (lowercase string of length 2 to 100, 0 <= k <= n - 1) are checked on parse; the visualization caps the string at 12 characters.",
  question: "Count the rotations of a string whose linear text has exactly k equal neighbouring pairs.",
  approaches: [
    { name: "Check each rotation", intuition: "Move each prefix to the end and count equal neighbours.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: "aabb, k = 2 gives 2", input: JSON.stringify({ s: "aabb", k: 2 }) },
    { label: "abab, k = 0 gives 4", input: JSON.stringify({ s: "abab", k: 0 }) },
    { label: "aaaa, k = 3 gives 4", input: JSON.stringify({ s: "aaaa", k: 3 }) },
    { label: "Two letters, no removal", input: "{\"s\":\"ab\",\"k\":0}" },
    { label: "Equal letters", input: "{\"s\":\"zzzz\",\"k\":1}" },
    { label: "Longest visual string, largest k", input: "{\"s\":\"aaaaaaaaaaaa\",\"k\":11}" },
    { label: "Long run: 12 letters", input: "{\"s\":\"acacbcaacaab\",\"k\":5}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <RotationPairsView run={run} step={step} />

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

export default function Problem4043Visualizer() {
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
