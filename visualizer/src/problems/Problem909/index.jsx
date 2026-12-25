import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Flatten', description: 'Flatten the board and seed the queue with square 1.' },
    { id: 'pop', label: 'Dequeue', description: 'Take the next square from the queue.' },
    { id: 'expand', label: 'Roll dice', description: 'Try rolls 1 to 6, following snakes and ladders.' },
    { id: 'done', label: 'Complete', description: 'Read the distance of the last square.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Board (JSON 2D array)',
  url: 'https://leetcode.com/problems/snakes-and-ladders/',
  complexity: 'O(n^2) time and space: each square is enqueued once and tries 6 rolls. Boards are capped at 20 x 20.',
  intuition: 'We do this step and repeat it for each square taken from the queue until the queue is empty. Each square spreads to the six squares a dice roll can reach, and a snake or ladder moves the landing square for free.',
  question: "On a boustrophedon board with snakes and ladders, find the fewest dice moves from square 1 to the last square.",
  approaches: [
    { name: "BFS over squares", intuition: "Map each square index to its board cell, apply any snake or ladder, and run breadth-first search with dice rolls of 1 to 6.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Ladder in 3 by 3', input: '[[-1,-1,9],[-1,4,-1],[-1,-1,-1]]' },
    { label: 'Single ladder top-left', input: '[[16,-1,-1,-1],[-1,-1,-1,-1],[-1,-1,-1,-1],[-1,-1,-1,-1]]' },
    { label: 'Unreachable end', input: '[[1,1,-1],[1,1,1],[-1,1,1]]' },
    { label: 'Smallest board', input: '[[-1,-1],[-1,-1]]' },
    { label: 'Label n*n in a corner', input: '[[4,-1],[-1,-1]]' },
    { label: 'Tall snakes and ladders', input: '[[-1,-1,-1],[-1,9,-1],[-1,-1,-1]]' },
    { label: 'Long run: 20 by 20 board', input: '[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,68,154,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,52,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,382,208,-1,-1],[-1,-1,-1,-1,-1,271,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,76,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,44,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,153],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]]' },
  ],
}

export default function SnakesAndLadders() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Squares: snake/ladder destination (· = plain)" length={run.cells.length - 1} indexOffset={1} active={step.cur - 1}
      valueAt={i => run.cells[i + 1] === -1 ? '·' : run.cells[i + 1]} roleAt={i => step.discovered.includes(i + 1) ? 'found' : run.cells[i + 1] === -1 ? '' : run.cells[i + 1] > i + 1 ? 'ladder' : 'snake'} />
    <IndexedSequence label="Distance (moves) per square" length={step.dist.length - 1} indexOffset={1} active={step.cur - 1}
      valueAt={i => step.dist[i + 1] === -1 ? '–' : step.dist[i + 1]} roleAt={i => step.dist[i + 1] === -1 ? '' : 'seen'} />
    <StackLane title="BFS queue (front first)" items={step.queue.map(String)} />
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Every roll costs one move, so BFS reaches each square in the fewest moves the first time it is discovered. A snake or ladder redirects the landing square for free.</p>
  </>} />
}
