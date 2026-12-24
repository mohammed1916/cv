import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RangeTallyView from "./RangeTallyView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4042",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums, k, start [l, r], and q (number of queries)',
  url: "https://leetcode.com/problems/valid-k-unique-subarrays-ii/",
  complexity: "O(q * n) time for q queries over an array of n values, by recounting each range. The visualization caps n at 14 and q at 12; The query interface takes the first range l0, r0 and q queries, as in the statement.",
  question: "Tally the values in each queried range and accept the range when it has exactly k distinct values, each appearing an even number of times.",
  approaches: [
    { name: "Recount each range", intuition: "Count the values in each query range.", time: "O(q x n)", space: "O(n)" },
  ],
  examples: [
    { label: "Two pairs", input: '{"nums":[1,1,2,2],"k":2,"start":[0,3],"q":2}' },
    { label: "Odd counts", input: '{"nums":[1,2,2,3],"k":1,"start":[0,3],"q":2}' },
    { label: "Moving window", input: '{"nums":[4,4,7,7,7,7],"k":2,"start":[1,5],"q":3}' },
    { label: "One digit", input: "{\"nums\":[7],\"k\":1,\"start\":[0,0],\"q\":1}" },
    { label: "Equal digits", input: "{\"nums\":[5,5,5,5],\"k\":2,\"start\":[1,2],\"q\":3}" },
    { label: "Longest with extremes", input: "{\"nums\":[0,9,0,9,0,9,0,9,0,9,0,9,0,9],\"k\":10,\"start\":[0,13],\"q\":12}" },
    { label: "Long run: 14 digits", input: "{\"nums\":[0,7,6,8,4,7,5,7,6,2,9,0,3,2],\"k\":4,\"start\":[2,10],\"q\":10}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <RangeTallyView run={run} step={step} />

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

export default function Problem4042Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} The next range comes from the current endpoints and the g value chosen by this answer.</p>}
    />
  );
}
