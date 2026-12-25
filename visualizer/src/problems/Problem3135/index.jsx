import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import CommonRunView from "./CommonRunView";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const phases = [
  { id: "start", label: "Table", description: "Zero table for the two strings." },
  { id: "compare", label: "Compare", description: "Check one letter of s against one letter of t." },
  { id: "match", label: "Extend", description: "Equal letters extend the shared run." },
  { id: "miss", label: "Reset", description: "Different letters end the shared run." },
  { id: "done", label: "Result", description: "Turn the best shared run into operations." },
];

const definition = {
  number: "3135",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with s and t (e.g. {"s":"abc","t":"def"})',
  url: "https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/",
  complexity: "O(|s| × |t|) time and space for the run table. The visualization accepts strings of 1 to 12 lowercase letters; the bounds shown are this visualization's own limits. The answer assumes a shared piece must be contiguous in both strings.",
  question: "Find the fewest add or remove operations at the ends of two strings that make them equal.",
  approaches: [
    { name: "Longest shared piece table", intuition: "A kept piece must be contiguous in both strings, so a table of matching runs gives the longest shared piece and the cost follows.", time: "O(|s| * |t|)", space: "O(|s| * |t|)" },
  ],
  examples: [
    { label: "Shared core", input: '{"s":"xxhelloyy","t":"hello"}' },
    { label: "Nothing shared", input: '{"s":"abc","t":"xyz"}' },
    { label: "Shifted middle", input: '{"s":"stone","t":"tones"}' },
    { label: "Single equal letters", input: "{\"s\": \"a\", \"t\": \"a\"}" },
    { label: "Single different letters", input: "{\"s\": \"a\", \"t\": \"b\"}" },
    { label: "Identical strings", input: "{\"s\": \"abcabc\", \"t\": \"abcabc\"}" },
    { label: "Long run: 12 letters each", input: "{\"s\": \"aabbccddeeff\", \"t\": \"ffeeddccbbaa\"}" },
  ],
};

const renderVisualStep = ({ run, step }) => <CommonRunView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function EqualizeByEndsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          The strings only shrink from their ends, so they can only meet on a shared contiguous piece. The table finds the longest such piece: {step.best} for {run.input.s} and {run.input.t}, giving {run.result} operations.
        </p>
      )}
    />
  );
}
