import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BlockSplitView from "./BlockSplitView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4036",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums (one count per query)',
  url: "https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/",
  complexity: "O(log x) time per count and O(log x) output length, because each letter stands for a block of 2 to the k copies and the blocks are taken greedily from the largest power down. The letter z is capped at 2 to the 25.",
  question: "Build the lexicographically largest string after splitting each letter's count into blocks of powers of two.",
  approaches: [
    { name: "Greedy largest block first", intuition: "Split each count greedily from the largest block down.", time: "O(log x) per count", space: "O(log x)" },
  ],
  examples: [
    { label: "Three counts", input: '{"nums":[3,5,6]}' },
    { label: "Single copy", input: '{"nums":[1]}' },
    { label: "Power of two", input: '{"nums":[8,7]}' },
    { label: "Single count of two", input: "{\"nums\":[2]}" },
    { label: "Equal counts", input: "{\"nums\":[4,4,4,4]}" },
    { label: "Largest count", input: "{\"nums\":[100000000,1]}" },
    { label: "Long run: six counts", input: "{\"nums\":[9072095,19096475,5911507,54311428,66921315,58791910]}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <BlockSplitView run={run} step={step} />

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

export default function Problem4036Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Two equal neighbours can merge into the next letter, so a run of 2 to the k copies can become a single letter k; the largest first block gives the greatest string.</p>}
    />
  );
}
