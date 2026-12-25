import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Direct distances', description: 'Fill the matrix with edge weights, 0 on the diagonal and infinity elsewhere.' },
    { id: 'pivot', label: 'Pivot city k', description: 'Let city k be a stepping stone; its row and column are the cells that can improve.' },
    { id: 'relax', label: 'Improve', description: 'Route i to j through k when that is shorter.' },
    { id: 'count', label: 'Count neighbours', description: 'Count the cities within the threshold of each city.' },
    { id: 'done', label: 'Complete', description: 'Report the city with the fewest neighbours (ties to the larger index).' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Graph (JSON with n, edges, threshold)',
  url: 'https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/',
  complexity: 'O(n^3) time and O(n^2) space for Floyd-Warshall. Visualization limited to 8 cities and 12 edges.',
  question: "Find the city with the fewest neighbours within a distance threshold.",
  approaches: [
    { name: "Floyd-Warshall", intuition: "Compute all-pairs shortest paths, then count the reachable cities under the threshold.", time: "O(n^3)", space: "O(n^2)" },
    { name: "Dijkstra from each city", intuition: "Run shortest paths from each city and count the close neighbours.", time: "O(n m log n)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Path, tie goes to city 3', input: '{"n":4,"edges":[[0,1,2],[1,2,5],[2,3,2]],"threshold":5}' },
    { label: 'Triangle with a long side', input: '{"n":3,"edges":[[0,1,3],[1,2,3],[0,2,7]],"threshold":4}' },
    { label: "Two cities", input: "{\"n\":2,\"edges\":[[0,1,4]],\"threshold\":4}" },
    { label: "Tied counts pick the larger city", input: "{\"n\":3,\"edges\":[[0,1,2],[1,2,2]],\"threshold\":2}" },
    { label: "No roads", input: "{\"n\":3,\"edges\":[],\"threshold\":5}" },
    { label: "Eight cities, threshold 30", input: "{\"n\":8,\"edges\":[[0,1,10],[1,2,10],[2,3,10],[3,4,10],[4,5,10],[5,6,10],[6,7,10],[7,0,10],[0,4,10],[1,5,10],[2,6,10],[3,7,10]],\"threshold\":30}" },
    { label: "Long run: eight cities, random roads", input: "{\"n\":8,\"edges\":[[7,3,8],[1,3,5],[1,7,6],[4,5,1],[3,0,10],[6,4,1],[7,4,9],[7,2,10],[1,4,7],[5,7,1],[2,0,1],[5,1,3]],\"threshold\":26}" },
  ],
}

export default function CityNeighbours() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <DistanceMatrixView label="Shortest distance between each pair of cities" matrix={step.matrix} activeCell={step.target ? { row: step.target[0], col: step.target[1] } : null} highlightedCells={step.highlighted} queueLabel="Neighbour counts" queue={step.queue} />
    <output aria-label="Answer">{step.phase === 'done' ? `City: ${run.result}` : 'Working...'}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Floyd-Warshall allows cities 0, 1, 2 and so on as stepping stones one at a time. After the last pivot every entry is the true shortest distance, so each city can be counted against the threshold.</p>
  </>} />
}
