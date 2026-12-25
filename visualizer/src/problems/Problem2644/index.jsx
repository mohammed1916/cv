import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  phases: [
    { id: "setup", label: "Setup", description: "Start with no best divisor yet." },
    { id: "divisor", label: "Divisor", description: "Pick the next divisor." },
    { id: "score", label: "Score", description: "Count how many numbers this divisor divides." },
    { id: "compare", label: "Compare", description: "Compare with the best score; ties favour the smaller divisor." },
    { id: "update", label: "Update", description: "Record this divisor as the new best." },
    { id: "done", label: "Result", description: "Return the divisor with the maximum score." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object (e.g. {"nums": [4,7,9,3,9], "divisors": [5,2,3]})',
  url: "https://leetcode.com/problems/find-the-maximum-divisibility-score/",
  complexity: "O(|nums| * |divisors|) time and O(|divisors|) space for the score list shown. Both arrays are at most 1000 elements.",
  question: "Given integers and divisors, return the divisor with the largest score, where the score is the count of numbers it divides; ties go to the smallest divisor.",
  approaches: [
    { name: "Check every divisor against every number", intuition: "Count divisibility for each divisor and keep the best score with the smallest value on ties.", time: "O(n * d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three divisors', input: '{"nums":[18,24,35,9,50],"divisors":[5,4,3]}' },
    { label: 'Prime divisors', input: '{"nums":[13,26,39,7],"divisors":[13,2,7]}' },
    { label: 'Nested divisors', input: '{"nums":[100,50,25,10],"divisors":[25,5]}' },
    { label: 'Single element', input: '{"nums":[6],"divisors":[3]}' },
    { label: 'Tie between two divisors', input: '{"nums":[6,10,15],"divisors":[5,3]}' },
    { label: 'Largest values and divisor 1', input: '{"nums":[1000000000,999999999,1],"divisors":[1,1000000000]}' },
    { label: 'Long run: 40 values', input: '{"nums":[774,987,438,384,453,845,187,744,928,895,642,103,715,254,295,225,745,973,214,913,783,265,90,701,993,566,440,543,770,864,604,875,623,363,570,623,844,50,149,173],"divisors":[18,12,14,20,4,10]}' },
  ],
};

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence
            label="Divisor scores (null = not yet scored)"
            length={run.input.divisors.length}
            valueAt={index => (step.scores[index] === null ? "?" : step.scores[index])}
            active={step.index ?? -1}
            roleAt={index => (step.bestDiv !== null && run.input.divisors[index] === step.bestDiv ? "best" : "")}
          />
          <p>Best so far: divisor {step.bestDiv ?? "none"} with score {step.bestScore}</p>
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

export default function FindTheMaximumDivisibilityScore() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  );
}
