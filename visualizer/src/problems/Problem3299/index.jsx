import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import ChainTableView from "./ChainTableView";
import { template } from "./templates";
import edgeCaseData from "./edgeCaseData.json";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const definition = {
  number: "3299",
  phases: [
    { id: "start", label: "Start", description: "No chains have been recorded yet." },
    { id: "extend", label: "Extend", description: "Look up chains one step below (rising) and above (falling)." },
    { id: "store", label: "Store", description: "Record the chains that end at this value and add their sums." },
    { id: "done", label: "Result", description: "Report the total modulo 1000000007." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON array of integers (e.g. [4,5,3,4])",
  url: "https://leetcode.com/problems/sum-of-consecutive-subsequences/",
  complexity: "O(n) expected time and O(n) space with hash maps keyed by value. The visualization accepts up to 12 values from -20 to 20 so the sums stay exact.",
  question: "Sum the values of every consecutive subsequence in an array, following the rules of the statement.",
  approaches: [
    { name: "Running hash maps by value", intuition: "Track, for each value, the total of consecutive subsequences ending at it, using hash maps.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Rising then falling", input: "[1,2,3,2]" },
    { label: "Mixed steps", input: "[4,5,3,4]" },
    { label: "Descending run", input: "[3,2,1]" },
    { label: 'Single value', input: '[0]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Extreme steps', input: '[-20,20,-20,20,-20,20]' },
    { label: 'Long run: twelve generated values', input: '[-7,-11,-8,-11,15,-17,5,-11,-19,7,19,-9]' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <ChainTableView run={run} step={step} />;

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true; } catch { return false; }
});
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === "requirements"),
  strategy: usableCases.filter(item => item.origin === "strategy"),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined;

export default function SumOfConsecutiveSubsequences() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Result: ${run.result}.` : ""}
        </p>
      )}
    />
  );
}
