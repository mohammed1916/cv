import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PermutationGridView from "./PermutationGridView";
import RecursiveCallTree from "../../components/shared/RecursiveCallTree";
import { code, python, parseInput, buildTrace } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const phases = [
  { id: "start", label: "Setup", description: "Start with an empty count." },
  { id: "place", label: "Place", description: "Fill the next position." },
  { id: "assign", label: "Assign", description: "The gcd is 1, so keep the value." },
  { id: "reject", label: "Reject", description: "The gcd is above 1." },
  { id: "count", label: "Count", description: "A full permutation qualifies." },
  { id: "backtrack", label: "Backtrack", description: "Undo the choice and try another value." },
  { id: "done", label: "Result", description: "Report the total." },
];

const definition = {
  number: "2992",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Integer n from 1 to 6 (e.g. 4)",
  url: "https://leetcode.com/problems/number-of-self-divisible-permutations/",
  complexity: "Backtracking visits at most n! complete arrangements, so it runs in O(n! * n) time with O(n) space for the recursion. The visualization caps n at 6; the trace checks each value against the position with gcd.",
  question: "Count the permutations of 1 to n where each position is divisible by its value or by the value at that position.",
  approaches: [
    { name: "Backtracking with pruning", intuition: "Place values position by position and reject any value that breaks the divisibility rule.", time: "O(n!) pruned", space: "O(n)" },
  ],
  examples: [
    { label: "Small", input: "3" },
    { label: "Five positions", input: "5" },
    { label: "Smallest n", input: '1' },
    { label: "Two positions", input: '2' },
    { label: "Largest n", input: '6' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => (
        <>
          <PermutationGridView run={run} step={step} />
          <RecursiveCallTree
            nodes={run.tree.slice(0, step.treeCount)}
            activeNodeId={step.nodeId ?? null}
            getTitle={node => node.choice}
            getSubtitle={node => node.subtitle}
            emptyLabel="No placements yet."
          />
        </>
      )

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function Problem2992Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => (
        <p>{step.message}</p>
      )}
    />
  );
}
