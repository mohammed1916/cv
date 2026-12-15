import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json';
import HouseCardsView from "./HouseCardsView";
import { buildTrace, parseInput, code, python } from './algorithm.js';

const definition = {
  phases: [
    { id: "start", label: "Base", description: "Zero cards make one empty house." },
    { id: "row", label: "Row size", description: "A row of this many triangles costs 3t - 1 cards and can be used once." },
    { id: "total", label: "Card count", description: "Add the houses that leave this many cards for the smaller rows." },
    { id: "done", label: "Result", description: "Report the ways for n cards." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with n (e.g. {"n":14})',
  url: "https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/",
  complexity: "O(n * sqrt(n)) time and O(n) space for n cards: there are about sqrt(2n / 3) row sizes, and each one updates n totals. Results are taken modulo 1000000007. The visualization caps n at 40.",
  question: "Count the ways to build a house of cards with exactly n cards, where each row has fewer triangles than the row below.",
  approaches: [
    { name: "Subset sum over distinct row sizes", intuition: "A row of t triangles uses 3t - 1 cards, and each row size can be used at most once, so count the subsets that use exactly n cards.", time: "O(n * sqrt n)", space: "O(n)" },
  ],
  examples: [
    { label: "Eight cards", input: '{"n":8}' },
    { label: "Fourteen cards", input: '{"n":14}' },
    { label: 'Smallest house', input: '{"n":1}' },
    { label: 'Largest allowed n', input: '{"n":40}' },
    { label: 'Long run: 40 cards', input: '{"n":37}' },
  ],
};

const renderVisualStep = ({ run, step }) => <HouseCardsView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfWaysToBuildHouseOfCards() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run && step.phase === "done" ? `Answer: ${run.result}.` : ""}
        </p>
      )}
    />
  );
}
