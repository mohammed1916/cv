import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import XorStateView from "./XorStateView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4047",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums (1 to 4 values from 0 to 7)',
  url: "https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/",
  complexity: "Breadth-first search over sorted arrays: the number of reachable multisets is bounded by the value range raised to the array length, so this is exponential in the worst case. The visualization caps the array at 4 values from 0 to 7; the official bounds are not verified in this draft.",
  question: "Replace one value with its XOR against a different value, using the fewest operations, until the total XOR is zero.",
  approaches: [
    { name: "Level-by-level search over sorted arrays", intuition: "Search the reachable sorted arrays level by level until the total XOR is zero.", time: "Bounded by the value range raised to the array length", space: "Depends on reachable states" },
  ],
  examples: [
    { label: "Already zero", input: '{"nums":[1,2,3]}' },
    { label: "Unreachable", input: '{"nums":[1,2]}' },
    { label: "Needs steps", input: '{"nums":[4,6,7]}' },
    { label: "One zero", input: "{\"nums\":[0]}" },
    { label: "Equal values", input: "{\"nums\":[5,5]}" },
    { label: "Largest values", input: "{\"nums\":[7,7,7,7]}" },
    { label: "Long run: four values", input: "{\"nums\":[0,1,5,2]}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <XorStateView run={run} step={step} />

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

export default function Problem4047Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Replacing a value by its XOR with a different value changes the total XOR to the XOR with the value that was kept, so the search tracks the array itself.</p>}
    />
  );
}
