import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import LetterLevelsView from "./LetterLevelsView";
import { buildTrace, code, parseInput, phases, python } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2539",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Lowercase string (e.g. aabb)",
  url: "https://leetcode.com/problems/count-the-number-of-good-subsequences/description/",
  complexity: "O(26 * L) time for L letters after counting, O(1) extra space with a small binomial table. The visualization caps the string at 20 lowercase letters;",
  question: "Count the good subsequences, where every letter used appears with the same frequency.",
  approaches: [
    { name: "Count letters then combine", intuition: "Count each letter's frequency and combine the counts for each common frequency value.", time: "O(26 * L)", space: "O(L)" },
  ],
  examples: [
    { label: "Example", input: '"aabb"' },
    { label: "Single letter", input: '"aaa"' },
    { label: "Mixed", input: '"abcabc"' },
    { label: 'Single letter', input: '"z"' },
    { label: 'Repeated letter', input: '"zzzzzzzzzz"' },
    { label: 'Twenty letters in order', input: '"abcdefghijklmnopqrst"' },
    { label: 'Long run: 20 random letters', input: '"nrhpzhthtwawvyupmtdy"' },
  ],
};

const renderVisualStep = ({ run, step }) => <LetterLevelsView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountGoodSubsequences() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ run, step }) => (
        <p>
          In a good subsequence every letter used appears the same number of times, say k. For each k, each letter either is left out or contributes exactly k of its positions, which is C(count, k) choices. Multiplying over letters counts every combination at that level, and subtracting the empty choice leaves the nonempty ones.
          {run ? ` Final answer: ${run.result}.` : ""} {step.message}
        </p>
      )}
    />
  );
}
