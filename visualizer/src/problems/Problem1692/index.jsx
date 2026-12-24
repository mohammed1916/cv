import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import Problem1692View from "./Problem1692View";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "1692",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with n (candies) and k (bags), e.g. {"n":4,"k":2}',
  url: "https://leetcode.com/problems/count-ways-to-distribute-candies/",
  complexity: "O(n * k) time and O(n * k) space with modulo 1000000007. The visualization caps n at 12.",
  question: "Count the ways to split n identical candies into k non-empty bags.",
  approaches: [
    { name: "Stirling table", intuition: "Build S(i, j) = j * S(i - 1, j) + S(i - 1, j - 1) modulo the prime.", time: "O(n * k)", space: "O(n * k)" },
  ],
  examples: [
    { label: "Four candies, two bags", input: '{"n":4,"k":2}' },
    { label: "Three candies, two bags", input: '{"n":3,"k":2}' },
  { label: 'One bag', input: '{"n":1,"k":1}' },
  { label: 'Bags equal to candies', input: '{"n":3,"k":3}' },
  { label: 'Largest n', input: '{"n":12,"k":6}' },
  { label: 'Long run: 12 candies', input: '{"n":12,"k":7}' },
  ],
};

const renderVisualStep = ({ run, step }) => <Problem1692View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1692() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
