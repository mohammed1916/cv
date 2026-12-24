import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/286.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WallsAndGatesScene from './WallsAndGatesScene';
import storyguide from './storyGuide.json';
import { getLearningSteps } from './learningSteps';
import LearningScenes from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '286',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON grid: rows of -1 (wall), 0 (gate), 2147483647 (empty room)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(m × n) because each cell enters the queue at most once and checks four neighbours. Space is O(m × n) for the distance grid and the queue.',
  question: 'Given a grid of walls, gates and empty rooms, fill each empty room with the distance to its nearest gate. Rooms that no gate can reach keep their placeholder value.',
  approaches: [
    { name: 'Multi-source BFS from all gates', intuition: 'Start one breadth-first search from every gate at once. The first time a room is reached is the shortest distance, because the search expands in rings of equal distance.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function WallsAndGates() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <WallsAndGatesScene run={run} step={step} />} />
}

export default WallsAndGates;
