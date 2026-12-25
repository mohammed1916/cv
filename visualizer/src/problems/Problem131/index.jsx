import OverviewVisual from './OverviewVisual';
import PointerRail from "../../components/shared/PointerRail";
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import { getExamples } from "../../config/examplesRegistry";
import PartitionStory from "./PartitionStory";
import { code, python, parseInput, buildTrace, pythonLineMap } from "./algorithm";
import "./PalindromePartitioningVisualizer.css";

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Start with an empty partition and an empty path." },
    { id: "inspect", label: "Inspect", description: "Look at the next candidate piece." },
    { id: "validate", label: "Validate", description: "Test whether the candidate piece is a palindrome." },
    { id: "branch", label: "Branch", description: "Try the piece and recurse on the rest." },
    { id: "try", label: "Try", description: "Try a candidate piece." },
    { id: "push", label: "Push", description: "Add the piece to the path." },
    { id: "pop", label: "Pop", description: "Remove the piece to try another choice." },
    { id: "record", label: "Record", description: "Store a complete partition." },
    { id: "complete", label: "Complete", description: "The whole string has been partitioned." },
    { id: "backtrack", label: "Backtrack", description: "Return to the previous choice." },
    { id: "done", label: "Result", description: "Report every palindrome partition." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "String (JSON object, e.g. {\"s\": \"aab\"})",
  url: "https://leetcode.com/problems/palindrome-partitioning/",
  complexity: "Exponential in the worst case for the number of partitions. The visualization caps the string at 16 characters.",
  question: "Split a string into pieces that are all palindromes and list every such split.",
  approaches: [
    { name: "Backtracking with palindrome check", intuition: "Try each prefix that is a palindrome and recurse on the rest of the string.", time: "O(n 2^n)", space: "O(n)" },
    { name: "Palindrome table plus backtracking", intuition: "Precompute which substrings are palindromes, then backtrack using the table.", time: "O(n 2^n)", space: "O(n^2)" },
  ],
  examples: getExamples("palindrome-partitioning").map(({ label, s }) => ({ label, input: JSON.stringify({ s }) })),
};

export default function PalindromePartitioningVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => (
        <>
          <PointerRail
            title="Candidate piece"
            values={run.s.split("")}
            pointers={[
              step.start !== null && step.start !== undefined && step.start < run.s.length && { id: "l", label: `l ${step.start}`, index: step.start, tone: "info" },
              step.end !== null && step.end !== undefined && step.end - 1 >= 0 && step.end - 1 < run.s.length && { id: "r", label: `r ${step.end - 1}`, index: step.end - 1, tone: "warning" },
            ].filter(Boolean)}
            range={step.start !== null && step.start !== undefined && step.end !== null && step.end !== undefined ? { start: step.start, end: step.end - 1 } : null}
            note="l and r mark the ends of the candidate piece; the piece must read the same both ways."
          />
          <PartitionStory story={run} step={step} />
        </>
      )}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
