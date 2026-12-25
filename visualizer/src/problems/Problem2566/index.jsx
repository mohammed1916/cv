import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "2566",
  phases: [
    { id: "setup", label: "Setup", description: "Split num into digits and start the high candidate." },
    { id: "scan", label: "Scan", description: "Find the first digit that is not 9." },
    { id: "raise", label: "Maximize", description: "Remap that digit to 9 to get the largest value." },
    { id: "lower", label: "Minimize", description: "Remap the first digit to 0 to get the smallest value." },
    { id: "done", label: "Result", description: "Report the difference between the two values." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with num (e.g. {"num": 11891})',
  url: "https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/",
  complexity: "O(d) time and O(d) space for d digits. The visualization caps num at 8 digits.",
  question: "Remap one digit to another digit to make the largest and smallest numbers possible, then return their difference.",
  approaches: [
    { name: "Try each digit remap", intuition: "Try replacing each digit with each other digit and track the largest and smallest results.", time: "O(d)", space: "O(d)" },
  ],
  examples: [
    { label: "11891", input: '{"num": 11891}' },
    { label: 'Single digit', input: '{"num":1}' },
    { label: 'All ones, eight digits', input: '{"num":11111111}' },
    { label: 'Largest eight digit number', input: '{"num":99999999}' },
    { label: 'Long run: eight digits', input: '{"num":14830792}' },
  ],
};

const renderVisualStep = ({ step }) => (
        <IndexedSequence
          label="Digits of num"
          length={step.text.length}
          active={step.scanIndex}
          valueAt={(index) => step.text[index]}
          roleAt={(index) => (index === step.foundIndex ? "remapped to 9" : "")}
        />
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RemapDigitVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
