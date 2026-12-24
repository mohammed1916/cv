import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm'
import Problem1810Scene from './Problem1810Scene'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '1810',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with grid (digits 0 to 9, 0 is a wall) and target [row, col]',
  url: 'https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/',
  examples: [
    { label: 'Detour around a wall', input: '{"grid":[[1,9,1],[1,0,1],[1,1,1]],"target":[0,2]}' },
    { label: 'Cheap lower route', input: '{"grid":[[1,3,1],[0,2,9],[4,1,1]],"target":[2,2]}' },
    { label: 'Target blocked off', input: '{"grid":[[1,0],[0,5]],"target":[1,1]}' },
    { label: 'Start is target', input: '{"grid":[[5]],"target":[0,0]}' },
  ],
  complexity: 'Exploration visits each reachable cell once with four moves per cell. The cost search is Dijkstra with a linear scan, so it is O(cells squared) here. The visual caps the grid at 8 by 8.',
  question: 'A robot explores an unseen grid and learns each cell cost only by stepping onto it. Find the cheapest total cost from the start to a target, or -1 if the target cannot be reached.',
  intuition: 'Map the reachable region by stepping and remembering each cost, then run Dijkstra on what was learned.',
  approaches: [
    { name: 'Explore, then Dijkstra', intuition: 'Use depth-first search to sense every reachable cell and its cost, then settle cells in order of smallest known cost.', time: 'O(cells squared) with a linear scan', space: 'O(cells)' },
  ],
}

export default function Problem1810Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1810Scene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The robot learns costs only by stepping, so exploration comes first. Dijkstra then settles the cheapest known cell each time.</p>
  </>} />
}
