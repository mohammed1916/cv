import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import IndexedSequence from "../../components/shared/IndexedSequence";
import PairGridView from "./PairGridView";
import { template } from "./templates";
import edgeCaseData from "./edgeCaseData.json";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "3265",
  phases: [
    { id: "setup", label: "Setup", description: "Pad the numbers to a common width." },
    { id: "reach", label: "Reach", description: "Collect every word reachable by one digit swap." },
    { id: "count", label: "Count", description: "Count an earlier number that is almost equal." },
    { id: "check", label: "Check", description: "Test an earlier number against the reach set." },
    { id: "done", label: "Result", description: "Return the count." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Numbers (JSON, e.g. {"nums": [123, 231]})',
  url: "https://leetcode.com/problems/count-almost-equal-pairs-i/",
  complexity: "O(n^2 * d^3) for n numbers with d digits: each number's one-swap reach is built and checked against earlier numbers. The visualization accepts 12 numbers up to 999999.",
  question: "Count index pairs whose numbers become equal after swapping two digits in at most one of them.",
  approaches: [
    { name: "Enumerate one-swap reachable numbers", intuition: "Generate every number reachable by one digit swap from each value and count matching pairs with a map.", time: "O(n^2 * d^3)", space: "O(n * d^2)" },
  ],
  examples: [
    { label: "Invented three values", input: '{"nums": [14, 41, 22]}' },
    { label: "Leading zero case (illustrative, not from the statement)", input: '{"nums": [100, 1]}' },
    { label: 'Two values', input: '{"nums":[1,2]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5]}' },
    { label: 'Largest allowed value', input: '{"nums":[999999,1]}' },
    { label: 'Long run: twelve generated values', input: '{"nums":[211222,26312,390674,51204,327680,503223,444496,802857,122642,584871,75123,996302]}' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => (
  <div>
    <IndexedSequence label="nums (padded to a common width)" length={run.input.nums.length}
      active={Math.max(0, step.j)} valueAt={index => step.texts[index]}
      roleAt={index => (index === step.i ? "candidate" : step.pairs.some(([a, b]) => a === index || b === index) ? "paired" : "")} />
    <PairGridView run={run} step={step} />
  </div>
);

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

export default function AlmostEqualPairsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
