import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'


const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set your distance to zero and queue yourself.' },
    { id: 'visit', label: 'Expand', description: 'Visit the next person in the queue and label unseen friends.' },
    { id: 'collect', label: 'Count', description: 'Count videos of people at the requested distance.' },
    { id: 'done', label: 'Sort', description: 'Sort by count, then by name.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with watchedVideos, friends, id and level (JSON)',
  url: 'https://leetcode.com/problems/get-watched-videos-by-your-friends/',
  complexity: 'O(n + E + V log V) time for n people, E friendships and V videos. The visualization caps people at 8.',
  question: "List the videos watched by friends exactly k steps away, ranked by frequency then name.",
  approaches: [
    { name: "BFS by level, then count", intuition: "Find the people exactly k edges away with BFS, then count and sort their videos.", time: "O(n + E + V log V)", space: "O(n + E + V)" },
    { name: "Set expansion per level", intuition: "Grow the frontier one level at a time with sets and count the videos of the final frontier.", time: "O(n + E + V log V)", space: "O(n)" },
  ],
  examples: [
    { label: "Friends of friends", input: "{\"watchedVideos\":[[\"mint\"],[\"lime\",\"mint\"],[\"plum\"],[\"lime\",\"fig\"],[\"fig\",\"kiwi\"]],\"friends\":[[1],[0,2,3],[1],[1,4],[3]],\"id\":0,\"level\":2}" },
    { label: "Ties sorted by name", input: "{\"watchedVideos\":[[\"mint\"],[\"lime\",\"mint\"],[\"plum\"],[\"lime\",\"fig\"],[\"fig\",\"kiwi\"]],\"friends\":[[1],[0,2,3],[1],[1,4],[3]],\"id\":1,\"level\":1}" },
    { label: "Three steps away", input: "{\"watchedVideos\":[[\"mint\"],[\"lime\",\"mint\"],[\"plum\"],[\"lime\",\"fig\"],[\"fig\",\"kiwi\"]],\"friends\":[[1],[0,2,3],[1],[1,4],[3]],\"id\":0,\"level\":3}" },
    { label: "Single person", input: "{\"watchedVideos\":[[\"alpha\"]],\"friends\":[[]],\"id\":0,\"level\":1}" },
  ],
}

export default function WatchedVideos() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <GraphTraversalView title="Friend network (BFS)" n={run.input.friends.length} edges={run.edges}
      labels={run.input.friends.map((_, i) => `P${i}`)} current={step.current} visited={step.visited}
      done={step.done} frontier={step.frontier} frontierTitle="Queue" />
    <output aria-label="Watched state">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Each step of breadth-first search adds one friendship, so the first time a person is reached is their true distance.</p>
    <p>Only people at exactly the requested distance contribute videos; closer friends and further friends are skipped.</p>
  </>} />
}
