import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/289.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GameOfLifeScene from './GameOfLifeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '289',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON grid of 0 and 1 rows (1 to 25 by 1 to 25)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(m × n) because each cell checks eight neighbours. Space is O(m × n) for the separate next-generation grid; the in-place follow-up would remove that extra grid.',
  question: 'Given a grid of live and dead cells, compute the next generation in which every cell updates at the same time, using the neighbour rules of the Game of Life.',
  approaches: [
    { name: 'Separate next-generation grid', intuition: 'Count each cell from the untouched board and write its next state into a second grid. Copy the second grid back once every cell is decided.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function GameOfLife() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <GameOfLifeScene run={run} step={step} />} />
}

export default withProblemStory(GameOfLife, storyGuide);
