import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from "../../components/shared/IndexedSequence";
import GoodGroupView from "./GoodGroupView";
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  number: "3272",
  phases: [
    { id: "setup", label: "Setup", description: "Start the set of good digit multisets." },
    { id: "palindrome", label: "Palindromes", description: "Build each palindrome with a nonzero first digit." },
    { id: "keep", label: "Keep", description: "Keep palindromes divisible by k." },
    { id: "skip", label: "Skip", description: "Skip palindromes that fail divisibility." },
    { id: "arrange", label: "Arrange", description: "Count arrangements of each good multiset." },
    { id: "leading", label: "No zero first", description: "Remove arrangements that start with 0." },
    { id: "add", label: "Add", description: "Add the arrangements to the total." },
    { id: "done", label: "Result", description: "Return the total." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Digit count n and divisor k (JSON, e.g. {"n": 3, "k": 5})',
  url: "",
  complexity: "Enumerates about 9 * 10^(ceil(n/2)-1) palindromes, then counts arrangements per distinct digit multiset. The visualization accepts n up to 6 and k up to 9. Official constraints were not obtained.",
  question: "Count n-digit integers whose digits can be rearranged into a palindrome divisible by k, with no leading zero.",
  approaches: [
    { name: "Enumerate palindromes, count arrangements", intuition: "Generate each palindrome of the required length, group the palindromes by their digit multiset, then count valid arrangements per multiset.", time: "O(9 * 10^(n/2) * n)", space: "O(10^(n/2))" },
  ],
  examples: [
    { label: "n 3, k 5 (search summary, not official)", input: '{"n": 3, "k": 5}' },
    { label: "n 1, k 4 (search summary, not official)", input: '{"n": 1, "k": 4}' },
    { label: 'Smallest n and k', input: '{"n":1,"k":1}' },
    { label: 'Equal size and k', input: '{"n":2,"k":2}' },
    { label: 'Mid-size input', input: '{"n":4,"k":6}' },
    { label: 'Largest n and k', input: '{"n":6,"k":9}' },
  ],
};

const renderVisualStep = ({ run, step }) => (
        <div>
          <IndexedSequence label="Palindromes with n digits" length={step.candidates.length}
            active={Math.max(0, step.index)} valueAt={index => step.candidates[index].text}
            roleAt={index => (step.candidates[index].divisible ? "divisible" : "")} />
          <GoodGroupView run={run} step={step} />
          <p>k = {run.input.k}.</p>
        </div>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GoodIntegersVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
