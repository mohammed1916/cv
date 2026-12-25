import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import PalindromeStory from "./PalindromeStory";
import { code, python, parseInput, buildTrace, pythonLineMap } from "./algorithm";
import "./ValidPalindromeVisualizer.css";

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Place a pointer at each end of the text." },
    { id: "compare", label: "Compare", description: "Compare the two outer alphanumeric characters." },
    { id: "match", label: "Match", description: "The two characters agree." },
    { id: "mismatch", label: "Mismatch", description: "The characters differ, so the text is not a palindrome." },
    { id: "skip", label: "Skip", description: "Ignore a character that is not alphanumeric." },
    { id: "update", label: "Advance", description: "Move both pointers inward." },
    { id: "done", label: "Result", description: "Report whether the cleaned text reads the same both ways." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Text (JSON object, e.g. {\"s\": \"A man, a plan, a canal: Panama\"})",
  url: "https://leetcode.com/problems/valid-palindrome/",
  complexity: "O(n) time and O(1) extra space for n characters. The visualization caps the text at 60 characters.",
  question: "Decide whether a string is a palindrome after ignoring non-alphanumeric characters and case.",
  intuition: "Read the text from both ends at once. Skip anything that is not a letter or digit, and stop as soon as the two outer characters differ.",
  approaches: [
    { name: "Two pointers", intuition: "Move a pointer from each end, skipping non-alphanumeric characters, and compare the lowercase letters.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Palindrome with punctuation", input: JSON.stringify({ s: "Was it a car or a cat I saw?" }) },
    { label: "Mismatch", input: JSON.stringify({ s: "hello world" }) },
    { label: "Single letter", input: JSON.stringify({ s: "x" }) },
  ],
};

export default function ValidPalindromeVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => (
        <PalindromeStory story={run} step={step} />
      )}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
