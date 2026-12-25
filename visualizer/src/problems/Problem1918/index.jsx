import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import Problem1918View from "./Problem1918View";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import OverviewVisual from './OverviewVisual';

const definition = {
  number: "1918",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums and k, e.g. {"nums":[3,1,2],"k":3}',
  url: "https://leetcode.com/problems/kth-smallest-subarray-sum/",
  complexity: "O(n log S) time and O(1) space for n values with total sum S. The visualization shows up to 10 entries of 1 to 9 so the window and search bounds fit on screen.",
  question: "Find the k-th smallest sum over all contiguous subarrays of a positive array.",
  approaches: [
    { name: "Binary search on the answer", intuition: "Binary search a candidate sum and count subarrays with sum at most it using two pointers.", time: "O(n log S)", space: "O(1)" },
    { name: "Enumerate all sums", intuition: "Generate every subarray sum, sort them, and read the k-th.", time: "O(n^2 log n)", space: "O(n^2)" },
  ],
  examples: [
    { label: "Third smallest", input: '{"nums":[3,1,2],"k":3}' },
    { label: "First smallest", input: '{"nums":[3,1,2],"k":1}' },
    { label: "Repeated values", input: '{"nums":[2,2,2],"k":4}' },
    { label: 'Single value', input: '{"nums":[5],"k":1}' },
    { label: 'Equal values', input: '{"nums":[4,4],"k":2}' },
    { label: 'Largest k for ten values', input: '{"nums":[9,9,9,9,9,9,9,9,9,9],"k":55}' },
    { label: 'Long run: ten values', input: '{"nums":[8,6,9,3,3,6,9,3,8,7],"k":28}' },
  ],
};

const renderVisualStep = ({ run, step }) => <Problem1918View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1918() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
