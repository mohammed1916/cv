import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "3389",
  phases: [
    { id: "count", label: "Count", description: "Count each letter." },
    { id: "target", label: "Target", description: "Choose a final frequency to test." },
    { id: "letter", label: "Letters", description: "Carry moved characters from letter to letter." },
    { id: "move", label: "Move", description: "Pay for characters moved forward." },
    { id: "result", label: "Compare", description: "Compare the cost of this target with the best so far." },
    { id: "done", label: "Result", description: "Return the cheapest total." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object: {"word": "acab"}',
  url: "https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/",
  complexity: "O(n^3 * 26) time in this DP for word length n, and O(n^2) space per letter. The visualization accepts words up to 24 characters.",
  question: "Find the fewest operations that make all letter frequencies in a word equal, where each operation changes one letter.",
  approaches: [
    { name: "Dynamic programming over letters", intuition: "For each target frequency, compute the cheapest way to make every letter count match it.", time: "O(n^3 * 26)", space: "O(n^2)" },
  ],
  examples: [
    { label: "Short mix", input: '{"word": "abbcc"}' },
    { label: "Repeated pair", input: '{"word": "xxyy"}' },
    { label: "Skewed counts", input: '{"word": "aaaxyz"}' },
    { label: 'Single letter', input: '{"word":"a"}' },
    { label: 'Repeated letter', input: '{"word":"aaaa"}' },
    { label: 'Longest allowed word', input: '{"word":"zyxwvutsrqponmlkjihgfedc"}' },
    { label: 'Long run: 24 letters', input: '{"word":"dkltsdwukyovfkdinqyszemu"}' },
  ],
};

const renderVisualStep = ({ step }) => (
        <>
          <IndexedSequence label="Original count of each letter (index 0 is a)" length={26}
            valueAt={index => step.counts[index]} active={step.letter ?? -1}
            roleAt={index => (index === step.letter ? "current" : "")} />
          <p>Target frequency: {step.target ?? "none yet"} · Cost now: {step.cost ?? "-"} · Best: {step.best}</p>
        </>
      )


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem3389Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
