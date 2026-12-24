import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import FairCandidatesView from "./FairCandidatesView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";

const definition = {
  number: "2417",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Positive integer n (e.g. 2)",
  url: "https://leetcode.com/problems/closest-fair-integer/description/",
  complexity: "O(d * k) time for k candidates tested, each with d digits. The visualization caps n at 1000 and walks upward one candidate at a time.",
  question: "Find the smallest integer at least n whose even digits and odd digits are equal in count.",
  approaches: [
    { name: "Test candidates upward", intuition: "Start at n and test each following number until one has equal even and odd digit counts.", time: "O(d * k)", space: "O(1)" },
  ],
  examples: [
    { label: "Example", input: "2" },
    { label: "Already fair", input: "10" },
    { label: "Hundreds", input: "999" },
    { label: 'Smallest n', input: '1' },
    { label: 'Largest n', input: '1000' },
    { label: 'Long run: n = 777', input: '777' },
  ],
};

const renderVisualStep = ({ run, step }) => <FairCandidatesView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ClosestFairInteger() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          A number is fair when its odd and even digit counts match. Starting at n and checking upward finds the smallest fair value at or above n.
          {run ? ` Final answer: ${run.result}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
