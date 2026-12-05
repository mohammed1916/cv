import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2492',
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at city 1 with the queue holding only city 1.' },
    { id: 'pop', label: 'Visit', description: 'Take the next city from the queue.' },
    { id: 'edge', label: 'Road', description: 'Look at a road leaving the current city.' },
    { id: 'done', label: 'Result', description: 'Return the lightest road reached.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": 5, "roads": [[1,2,8],[2,3,4]]}',
  url: 'https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/',
  complexity: 'O(n + m) time for a breadth-first walk over m roads. The visualization caps the city count at 8.',
  question: "Find the smallest road distance on any path between city 1 and city n.",
  approaches: [
    { name: "Breadth-first walk", intuition: "Walk the roads from city 1 and keep the smallest road weight seen on a component that reaches city n.", time: "O(n + m)", space: "O(n + m)" },
  ],
  examples: [
    { label: 'Light road off the path', input: '{"n":5,"roads":[[1,2,8],[2,3,4],[3,5,6],[2,4,3],[4,5,9]]}' },
    { label: 'Detour to a light road', input: '{"n":3,"roads":[[1,2,12],[2,3,5],[1,3,11]]}' },
    { label: 'Two cities', input: '{"n":2,"roads":[[1,2,5]]}' },
    { label: 'Equal distances', input: '{"n":3,"roads":[[1,2,4],[2,3,4],[1,3,8]]}' },
    { label: 'Largest distance', input: '{"n":8,"roads":[[1,2,9999],[2,3,9999],[3,4,9999],[4,5,9999],[5,6,9999],[6,7,9999],[7,8,9999],[1,8,9999]]}' },
    { label: 'Long run: 12 roads', input: '{"n":8,"roads":[[1,2,6384],[2,3,3740],[3,4,2822],[4,5,4333],[5,6,8466],[6,7,755],[7,8,7620],[4,3,1245],[1,4,1449],[3,4,2345],[6,3,2740],[2,7,2203]]}' },
  ],
}

export default function MinimumScorePath() {
  return <AlgorithmWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const { n, roads } = run.input
    const labels = Array.from({ length: n }, (_, i) => String(i + 1))
    const toIndex = city => city - 1
    return <>
      <GraphTraversalView title="Roads and visited cities" n={n} edges={roads.map(([a, b]) => [toIndex(a), toIndex(b)])} labels={labels}
        current={step.current === null ? null : toIndex(step.current)} neighbour={step.neighbour === null ? null : toIndex(step.neighbour)}
        visited={step.visited.map(toIndex)} frontier={step.queue.map(toIndex)} frontierKind="queue" frontierTitle="Queue"
        tags={{}} />
      <RecordStateTable label="Roads" columns={['from', 'to', 'distance']} rows={roads.map(([a, b, d]) => ({ from: a, to: b, distance: d }))}
        activeRow={roads.findIndex(([a, b]) => step.current !== null && step.neighbour !== null && ((a === step.current && b === step.neighbour) || (b === step.current && a === step.neighbour)))} />
      <output aria-label="Lightest road so far">{step.best === null ? 'No road examined yet' : `Lightest so far: ${step.best}`}</output>
      <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
    </>
  }} renderReasoning={() => <>
    <p>A walk may reuse roads and cities, so from city 1 you can detour to every city in its connected component and come back. The answer is the lightest road in that component.</p>
    <p>The breadth-first walk visits each reachable city once; each road it touches lowers the running minimum.</p>
  </>} />
}
