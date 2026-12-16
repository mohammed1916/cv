import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1926',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with maze (rows of . empty and + wall) and entrance [row, col]',
  url: 'https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/',
  complexity: 'O(m·n) time and space: each empty cell is queued at most once.',
  question: "Find the fewest steps from an entrance cell to the nearest empty border cell in a maze.",
  approaches: [
    { name: "Breadth-first search", intuition: "Expand outward from the entrance one step at a time; the first border cell reached is the nearest exit.", time: "O(m n)", space: "O(m n)" },
  ],
  examples: [
    { label: 'Exit one step away', input: '{"maze":["+.+","...","+.+"],"entrance":[1,1]}' },
    { label: 'Walled in', input: '{"maze":["+++","+.+","+++"],"entrance":[1,1]}' },
    { label: 'Single open cell', input: '{"maze":["."],"entrance":[0,0]}' },
    { label: 'Corridor of open cells', input: '{"maze":["....."],"entrance":[0,2]}' },
    { label: 'Long run: 8 by 8 generated maze', input: '{"maze":["....+...","...+...+","+...+...","+...+...",".+++..++","..+.....","+.......","..+....."],"entrance":[0,0]}' },
  ],
}

export default function Problem1926Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
      const { maze, entrance } = run.input
      const grid = {
        rows: maze.length, cols: maze[0].length,
        blocked: (r, c) => maze[r][c] === '+',
        text: (r, c) => (maze[r][c] === '+' ? '#' : step.dist[r][c] >= 0 ? String(step.dist[r][c]) : ''),
      }
      const visited = step.reached
      const done = []
      return <>
        <GraphTraversalView title="Breadth-first search from the entrance" grid={grid}
          current={step.current} neighbour={step.neighbour} visited={visited} frontier={step.frontier} done={done}
          frontierKind="queue" frontierTitle="Queue (front first)" legend={{ done: 'finished' }} />
        <p>The entrance is at {entrance[0]}, {entrance[1]}. Numbers in cells are step counts from the entrance. Border cells that are reached are exits.</p>
        {step.result !== undefined && <output aria-label="Nearest exit">Nearest exit: {step.result}</output>}
      </>
    }}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
