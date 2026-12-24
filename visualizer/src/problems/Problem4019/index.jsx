import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MergeCloseView from "./MergeCloseView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4019",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with s (lowercase letters) and k (maximum distance)',
  url: "https://leetcode.com/problems/merge-close-characters-ii/",
  complexity: "Each pass scans up to n times k pairs and a round can delete one character, so the simple simulation costs O(n^2 * k) time in the worst case. The visualization caps s at 16 letters; the official bounds are not verified in this draft.",
  question: "Repeatedly remove the right letter of the leftmost equal pair that sits within distance k, until no close pair remains.",
  approaches: [
    { name: "Repeated leftmost-pair removal", intuition: "Find the leftmost close equal pair, delete its right letter, and repeat on the shorter string.", time: "O(n^2 x k) worst case", space: "O(n)" },
  ],
  examples: [
    { label: "Adjacent pair", input: '{"s":"aab","k":1}' },
    { label: "Far end matches", input: '{"s":"abca","k":3}' },
    { label: "Chained merges", input: '{"s":"banana","k":2}' },
    { label: "Single letter", input: "{\"s\":\"a\",\"k\":1}" },
    { label: "Equal letters", input: "{\"s\":\"aaaa\",\"k\":2}" },
    { label: "Longest word, largest k", input: "{\"s\":\"zyxwvutsrqponmlk\",\"k\":16}" },
    { label: "All distinct letters", input: "{\"s\":\"abcdefghijklmnop\",\"k\":1}" },
    { label: "Long run: 16 letters", input: "{\"s\":\"adebbbdcdaebedec\",\"k\":8}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MergeCloseView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem4019Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Deleted ${step.removed?.length ?? 0} character${(step.removed?.length ?? 0) === 1 ? "" : "s"} so far.` : ""}
        </p>
      )}
    />
  );
}
