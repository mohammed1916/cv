import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/number-of-islands-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NumberOfIslandsIIScene from './NumberOfIslandsIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '305',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with m, n and positions',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ m: example.m, n: example.n, positions: example.positions }),
  })),
  complexity: 'Each operation does a few union-find lookups, near-constant with path halving. Time is about O(k log(mn)) for k operations without union by rank; space is O(mn) for the parent array and land set. Visual trace limit: at most 400 cells and 60 operations.',
  question: 'Start with an empty m-by-n grid of water. After each operation that turns one cell into land, report how many separate land islands exist, where cells touch only through their four sides.',
  approaches: [
    { name: 'Union-find with a land set', intuition: 'Each new land cell starts an island; each land neighbour in a different island merges with it and lowers the count by one. Repeated land cells change nothing.', time: 'About O(k log(mn))', space: 'O(mn)' },
  ],
}

function NumberOfIslandsIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NumberOfIslandsIIScene run={run} step={step} />} />
}

export default withProblemStory(NumberOfIslandsIIVisualizer, storyGuide);
