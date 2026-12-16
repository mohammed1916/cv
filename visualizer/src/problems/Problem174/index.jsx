import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/dungeon-game.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DungeonGameScene from './DungeonGameScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '174',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Dungeon grid (JSON array of rows)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.dungeon) })),
  complexity: 'Time is O(m × n): each room is computed once. Space is O(m × n) for the table; a single row suffices for the answer alone.',
  question: 'A knight moves right or down from the top-left room to the bottom-right room. Each room heals or damages. Find the least starting health that keeps the knight alive, with health at least 1 at every step.',
  approaches: [
    { name: 'Reverse DP from the exit', intuition: 'Work backwards: the health needed in a room depends only on the requirement of the cheaper next room, so each room is computed once.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function DungeonGameVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DungeonGameScene run={run} step={step} />} />
}

export default withProblemStory(DungeonGameVisualizer, storyGuide);
