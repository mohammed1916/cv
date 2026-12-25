import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  phases: [
    { id: "start", label: "Setup", description: "Start with a zero count." },
    { id: "scan", label: "Scan", description: "Visit each character of s." },
    { id: "check", label: "Check", description: "Compare the character with c." },
    { id: "count", label: "Count", description: "Count one more occurrence of c." },
    { id: "done", label: "Result", description: "Apply the pair formula to the count." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with s and c (e.g. {"s":"abada","c":"a"})',
  url: "https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/",
  complexity: "O(n) time and O(1) extra space. The visualization caps s at 50 characters.",
  question: "Count the substrings that start and end with a given character.",
  approaches: [
    { name: "Count occurrences", intuition: "Count occurrences of the character c, then add c(c+1)/2 to account for all start and end pairs.", time: "O(n)", space: "O(1)" },
    { name: "Enumerate pairs", intuition: "Check every pair of positions directly.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: "Example", input: '{"s":"banana","c":"n"}' },
    { label: "Example", input: '{"s":"kkkk","c":"k"}' },
    { label: "Example 3", input: '{"s":"xbxxbx","c":"x"}' },
    { label: "Single character", input: "{\"s\":\"a\",\"c\":\"a\"}" },
    { label: "Only the target letter", input: "{\"s\":\"aaaa\",\"c\":\"a\"}" },
    { label: "Target absent", input: "{\"s\":\"abc\",\"c\":\"z\"}" },
    { label: "Longest allowed: 50 characters", input: "{\"s\":\"ababababababababababababababababababababababababab\",\"c\":\"b\"}" },
    { label: "Long run: 50 characters", input: "{\"s\":\"dcbadcbadcbadcbadcbadcbadcbadcbadcbadcbadcbadcbadc\",\"c\":\"c\"}" },
  ],
};

const renderVisualStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label={`s (c = "${run.input.c}")`}
            length={run.input.s.length}
            valueAt={(i) => run.input.s[i]}
            active={step.index}
            roleAt={(i) => (step.matches.includes(i) ? "read" : "")}
          />
          <p>Occurrences of c: {step.count}</p>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountSubstringsStartingAndEnding() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
