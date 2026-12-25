import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import CompressionLedgerView from "./CompressionLedgerView";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const phases = [
  { id: "start", label: "Start", description: "Clear the 26 letter totals." },
  { id: "group", label: "Group", description: "Add one group's frequency to its letter." },
  { id: "emit", label: "Emit", description: "Write a letter that has a total." },
  { id: "done", label: "Result", description: "Return the compressed string." },
];

const definition = {
  number: "3167",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Compressed string of letter-and-number groups (e.g. "b12a3b4")',
  url: "https://leetcode.com/problems/better-compression-of-string/",
  complexity: "O(n + 26) time and O(1) extra space for n characters of input. The visualization accepts up to 16 groups with frequencies of up to six digits; the limits shown are this visualization's own.",
  question: "Decode a compressed string of letter groups with frequencies and produce its better compressed form.",
  approaches: [
    { name: "Combine groups per letter", intuition: "Add up the frequencies for each letter, then write the letters in order.", time: "O(n + 26)", space: "O(1)" },
  ],
  examples: [
    { label: "Split letters", input: '"b12a3b4"' },
    { label: "One group", input: '"z1"' },
    { label: "Repeated letter", input: '"c2c2c2a10a1"' },
    { label: "Single group", input: "\"a1\"" },
    { label: "Largest frequency", input: "\"z999999\"" },
    { label: "Long run: sixteen groups", input: "\"a1b2c3d4e5f6g7h8i9j10k11l12m13n14o15p16\"" },
  ],
};

const renderVisualStep = ({ run, step }) => <CompressionLedgerView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function BetterCompressionVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run }) => (
        <p>
          A letter can appear in several groups, so its frequencies are added first. Writing the letters in alphabetical order gives one group per letter: {run.result}.
        </p>
      )}
    />
  );
}
