import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2553",
  phases: [
    { id: "setup", label: "Setup", description: "Start with an empty answer list." },
    { id: "scan", label: "Value", description: "Take the next number from nums." },
    { id: "digit", label: "Digit", description: "Pick the next digit of the current number." },
    { id: "append", label: "Append", description: "Append the digit to the answer." },
    { id: "done", label: "Result", description: "Report the separated digits." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with nums (e.g. {"nums": [13, 25, 83, 77]})',
  url: "https://leetcode.com/problems/separate-the-digits-in-an-array/",
  complexity: "O(n * d) time and O(n * d) space for n numbers with at most d digits each. The visualization caps nums at 20 values.",
  question: "Replace each number with its digits in order, keeping the original order of the numbers.",
  approaches: [
    { name: "Split each number", intuition: "Convert each number to its digits and append them in order.", time: "O(n * d)", space: "O(n * d)" },
  ],
  examples: [
    { label: "[13,25,83,77]", input: '{"nums": [13, 25, 83, 77]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7]}' },
    { label: 'Largest value', input: '{"nums":[100000,99999,1]}' },
    { label: 'Long run: 20 values', input: '{"nums":[1774,81560,48657,76717,75008,3183,6544,57376,68999,15900,42930,38974,89230,9467,64354,34660,78402,64007,50446,14446]}' },
  ],
};

const renderVisualStep = ({ step }) => (
        <>
          <IndexedSequence label="nums" length={step.nums.length} active={step.valueIndex}
            valueAt={(index) => step.nums[index]} roleAt={(index) => (index === step.valueIndex ? "current value" : "")} />
          <IndexedSequence label="answer" length={step.answer.length} active={step.answer.length - 1}
            valueAt={(index) => step.answer[index]} roleAt={() => ""} />
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SeparateDigitsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
