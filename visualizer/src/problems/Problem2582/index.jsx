import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "2582",
  phases: [
    { id: "setup", label: "Setup", description: "Place the pillow with person 1 and choose the forward direction." },
    { id: "loop", label: "Second", description: "Advance time by one second." },
    { id: "move", label: "Pass", description: "Move the pillow one person in the current direction." },
    { id: "check", label: "Check", description: "See whether the pillow reached an end of the line." },
    { id: "turn", label: "Reverse", description: "Reverse direction at an end." },
    { id: "done", label: "Result", description: "Report who holds the pillow after the given time." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with n and time (e.g. {"n": 4, "time": 5})',
  url: "https://leetcode.com/problems/pass-the-pillow/",
  complexity: "O(time) time and O(1) space for this simulation. The visualization caps n and time at 1000.",
  question: "A pillow is passed along a line of people and bounces at the ends; find who holds it after a given time.",
  approaches: [
    { name: "Simulate each second", intuition: "Move the pillow one person each second and reverse at the ends.", time: "O(time)", space: "O(1)" },
    { name: "Modular arithmetic", intuition: "The position repeats every 2(n - 1) seconds, so reduce the time modulo that period.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: "n=4, time=5", input: '{"n": 4, "time": 5}' },
    { label: "n=8, time=9", input: '{"n": 8, "time": 9}' },
    { label: 'Smallest n and time', input: '{"n":2,"time":1}' },
    { label: 'Equal n and time', input: '{"n":5,"time":5}' },
    { label: 'Largest n and time', input: '{"n":1000,"time":1000}' },
    { label: 'Long run: n 500, time 777', input: '{"n":500,"time":777}' },
  ],
};

const renderVisualStep = ({ step }) => (
        <IndexedSequence
          label="People in line"
          length={step.n}
          indexOffset={1}
          active={step.pos - 1}
          valueAt={(index) => (index + 1 === step.pos ? "pillow" : "")}
          roleAt={(index) => (index + 1 === step.pos ? "holder" : "")}
        />
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PassThePillowVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
