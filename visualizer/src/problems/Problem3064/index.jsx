import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { code, python, parseInput, buildTrace } from "./algorithm.js";
import BitOracleView from "./BitOracleView";

const definition = {
  number: "3064",
  phases: [
    { id: "start", label: "Setup", description: "Start with an empty answer." },
    { id: "probe", label: "Probe", description: "Ask about one bit; the reply is 0." },
    { id: "set", label: "Set", description: "Ask about one bit; the reply is 1." },
    { id: "done", label: "Result", description: "Return the recovered number." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Hidden integer n as JSON (1 to 2^30 - 1)",
  url: "https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/",
  complexity: "O(1) oracle calls per bit, 30 calls in total, and O(1) extra space. The visualization draws the hidden number from the presets; the algorithm reads it only through the oracle replies.",
  question: "Find a hidden number by asking bitwise questions through an oracle.",
  approaches: [
    { name: "Bit probing", intuition: "Ask one question per bit position and set the bit when the oracle's answer shows it.", time: "O(log N)", space: "O(1)" },
  ],
  examples: [
    { label: "Bits 0, 2 and 5", input: "37" },
    { label: "Single bit", input: "1024" },
    { label: "All thirty bits", input: "1073741823" },
    { label: 'Smallest value', input: '1' },
    { label: 'Alternating bits', input: '21845' },
    { label: 'Largest value 2^30 - 2', input: '1073741822' },
    { label: 'Long run: 30-bit value', input: '987654321' },
  ],
};

const renderVisualStep = ({ run, step }) => <BitOracleView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem3064Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
