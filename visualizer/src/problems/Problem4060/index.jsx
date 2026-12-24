import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DigitWalkView from "./DigitWalkView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4060",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with l and r (integers, 1 <= l <= r <= 10^12)',
  url: "https://leetcode.com/problems/count-evenly-good-integers/",
  complexity: "O(D * 10) time for D digits, to count up to one bound; the answer is the difference of two such counts. The bound 10^12 used here is a visualization choice, and the official range is not verified in this draft.",
  question: "Count the integers up to a bound that satisfy the evenly-good digit rule.",
  approaches: [
    { name: "Digit DP over prefixes", intuition: "Walk the digits of the bound, tracking the parity of even digits and whether the prefix is still tight; add every smaller prefix whose remaining digits can finish the count.", time: "O(d)", space: "O(1)" },
    { name: "Brute-force check", intuition: "Test every integer up to the bound directly; simple but too slow for large bounds.", time: "O(N d)", space: "O(1)" },
  ],
  examples: [
    { label: "First ten", input: '{"l":1,"r":10}' },
    { label: "Three digits", input: '{"l":100,"r":250}' },
    { label: "Single number", input: '{"l":7,"r":7}' },
    { label: "Smallest range", input: "{\"l\":1,\"r\":1}" },
    { label: "Equal ends", input: "{\"l\":50,\"r\":50}" },
    { label: "Largest range end", input: "{\"l\":1,\"r\":1000000000000}" },
    { label: "Long run: twelve-digit range", input: "{\"l\":123456789,\"r\":987654321012}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <DigitWalkView run={run} step={step} />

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

export default function Problem4060Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each number is judged only by the parity of its even digits, so a table of digit-string counts by parity answers every completion at once.</p>}
    />
  );
}
