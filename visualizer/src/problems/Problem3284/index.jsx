import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RunStripView from "./RunStripView";
import { code, python, parseInput, buildTrace } from './algorithm.js'

const definition = {
  number: "3284",
  phases: [
    { id: "start", label: "Singletons", description: "Each single element is a consecutive subarray." },
    { id: "diff", label: "Step", description: "Compare the new neighbour with the previous one." },
    { id: "add", label: "Add runs", description: "Add the sums of the runs that end at this position." },
    { id: "done", label: "Result", description: "Report the total modulo 1000000007." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON array of integers (e.g. [1,2,3,2])",
  url: "https://leetcode.com/problems/sum-of-consecutive-subarrays/",
  complexity: "O(n) time and O(1) extra space: each position updates two running runs. The visualization accepts up to 12 values from -100 to 100 so every intermediate sum is exact.",
  question: "Find the sum of every maximal run of consecutive values, counting each run's total sum once.",
  approaches: [
    { name: "Two running runs", intuition: "Track the running sum of the current consecutive run and the best sum of the runs ending at each position.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Rising then falling", input: "[1,2,3,2]" },
    { label: "Break in the run", input: "[5,4,9,10]" },
    { label: "Single value", input: "[7]" },
    { label: 'Two equal values', input: '[4,4]' },
    { label: 'Extreme magnitudes', input: '[-100,100,-100,100]' },
    { label: 'Negative run', input: '[-5,-7,-9,-12,-3]' },
    { label: 'Long run: twelve generated values', input: '[-27,98,89,58,90,-46,90,77,-37,-39,47,60]' },
  ],
};

const renderVisualStep = ({ run, step }) => <RunStripView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SumOfConsecutiveSubarrays() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Result: ${run.result}.` : ""}
        </p>
      )}
    />
  );
}
