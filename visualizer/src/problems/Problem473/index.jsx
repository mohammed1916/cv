import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/matchsticks-to-square.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SquareSidesScene from './SquareSidesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '473',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Matchsticks (JSON array of positive integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matchsticks) })),
  complexity: 'Worst case is O(4^n) for n sticks, reduced by the sorted order and the empty-side skip. Space is O(n) for the recursion. The visual is capped at 8 sticks.',
  question: 'Given matchstick lengths, decide whether every stick can be used exactly once to form the four equal sides of a square.',
  approaches: [
    { name: 'Longest-first backtracking', intuition: 'Check the total and the longest stick, then place sticks longest first onto four sides, undoing a placement when it leads nowhere. Skip repeated empty sides.', time: 'O(4^n) worst case, pruned', space: 'O(n)' },
  ],
}

function MatchsticksVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SquareSidesScene run={run} step={step} />} />
}

export default withProblemStory(MatchsticksVisualizer, storyGuide);
