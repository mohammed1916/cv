import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/zuma-game.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ZumaScene from './ZumaScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '488',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with board and hand strings (R, Y, B, G, W)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ board: example.board, hand: example.hand }) })),
  complexity: 'Time is exponential in the hand size in the worst case (at most 16 gaps times 5 colors per level, with memo on (row, hand)). Space is O(states) for the memo plus O(hand) recursion depth. The trace stops early on very large inputs (labelled visual limit).',
  question: 'A row of colored balls must be cleared by inserting balls from a hand. Any run of three or more equal balls disappears, and the collapse repeats. What is the fewest insertions that clear the row, or -1?',
  approaches: [
    { name: 'Search over insertions with memo', intuition: 'Try every hand color at every gap, collapse the row, and recurse with one ball less in hand. Memoise on (row, sorted hand) so each situation is solved once.', time: 'exponential worst case, bounded by the memo', space: 'O(states)' },
  ],
}

function ZumaVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ZumaScene run={run} step={step} />} />
}

export default withProblemStory(ZumaVisualizer, storyGuide);
