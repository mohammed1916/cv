import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "2717",
  phases: [
    { id: "setup", label: "Length", description: "Read n, the permutation length." },
    { id: "find", label: "Locate", description: "Find the positions of 1 and n." },
    { id: "front", label: "1 to front", description: "Count the swaps that move 1 to index 0." },
    { id: "back", label: "n to end", description: "Count the swaps that move n to the last index." },
    { id: "check", label: "Overlap?", description: "Check whether 1 sits after n." },
    { id: "adjust", label: "Correct", description: "Remove the swap counted twice." },
    { id: "done", label: "Return", description: "Return the total number of swaps." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'nums JSON object (e.g. {"nums": [2,1,4,3]})',
  url: "https://leetcode.com/problems/semi-ordered-permutation/",
  complexity: "O(n) time and O(1) extra space for permutation length n between 2 and 50.",
  question: "Given a permutation, find the minimum number of adjacent swaps to place one at the start and n at the end.",
  approaches: [
    { name: "Positions of 1 and n", intuition: "Count the swaps needed to move 1 to the front and n to the end, subtracting one if n is before 1.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Overlapping moves", input: '{"nums": [3,1,2]}' },
    { label: "Long walk", input: '{"nums": [4,1,3,2]}' },
    { label: "Already in place", input: '{"nums": [1,4,2,3]}' },
    { label: 'Two values swapped', input: '{"nums":[2,1]}' },
    { label: 'Already sorted', input: '{"nums":[1,2,3,4,5]}' },
    { label: 'Reverse order', input: '{"nums":[5,4,3,2,1]}' },
    { label: 'Long run: 50 values', input: '{"nums":[3,26,49,32,9,12,47,30,22,37,36,39,38,28,7,2,24,43,33,42,31,11,20,4,17,44,25,14,35,8,21,34,19,50,27,15,41,5,48,1,46,13,10,23,29,6,16,40,45,18]}' },
  ],
};

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence
            label="nums (permutation)"
            length={step.nums.length}
            valueAt={(index) => step.nums[index]}
            active={step.one}
            roleAt={(index) => (index === step.one ? "value 1" : index === step.last ? `value ${step.n}` : "")}
          />
          <dl>
            <dt>Index of 1</dt>
            <dd>{step.one >= 0 ? step.one : "not located"}</dd>
            <dt>Index of {step.n}</dt>
            <dd>{step.last >= 0 ? step.last : "not located"}</dd>
            <dt>Swaps so far</dt>
            <dd>{step.swaps}</dd>
          </dl>
          {step.phase === "done" && <output aria-label="Semi-ordered permutation result">Minimum swaps: {run.result}</output>}
        </>
      )

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SemiOrderedPermutationVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>Moving 1 to the front costs one swap per position it must pass. Moving n to the end costs one swap per position between it and the last index.</p>
          <p>If 1 starts after n, moving 1 left also shifts n one step right, so one swap is counted in both moves and is subtracted once.</p>
          <p>{step.message}</p>
        </>
      )}
    />
  );
}
