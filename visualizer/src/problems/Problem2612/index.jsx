import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Place the single 1 at p with zero operations.' },
    { id: 'visit', label: 'Expand', description: 'Try each window of length k that contains the 1.' },
    { id: 'reach', label: 'Reach', description: 'Record a new position one operation further.' },
    { id: 'done', label: 'Answers', description: 'Return the count for every position.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, p, banned and k (JSON)',
  url: 'https://leetcode.com/problems/minimum-reverse-operations/',
  complexity: 'O(n * k) time for this visualization, which caps n at 12. Efficient solutions use sorted sets per parity.',
  question: "Given an array and a position of a one, find the minimum number of reverse operations needed to move that one to every reachable target index, with each reversal taking a fixed window size.",
  approaches: [
    { name: "BFS over reachable positions", intuition: "Use breadth-first search over positions that can be reached in one reversal, grouping by parity with sorted sets.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Seven positions, k four', input: '{"n":7,"p":2,"banned":[0,5],"k":4}' },
    { label: 'Window 1', input: '{"n":4,"p":2,"banned":[0,1,3],"k":1}' },
    { label: 'Single position', input: '{"n":1,"p":0,"banned":[],"k":1}' },
    { label: 'Full-length window', input: '{"n":5,"p":2,"banned":[],"k":5}' },
    { label: 'Most positions banned', input: '{"n":12,"p":11,"banned":[0,1,2,3,4,5,6,7,8,9],"k":12}' },
    { label: 'Long run: twelve positions', input: '{"n":12,"p":6,"banned":[0,2,4,8,10],"k":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Operations to bring the 1 to each position (-1 = never)" length={run.input.n}
      valueAt={i => step.dist[i]} active={step.pos ?? -1}
      roleAt={i => (run.input.banned.includes(i) ? 'banned' : '')} />
    <output aria-label="Reverse state">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReverseOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the position of the single 1 matters, so the search is over positions rather than whole arrays.</p>
    <p>Reversing the window that starts at s sends position i to s + (s + k - 1) - i, which gives the set of destinations for each i.</p>
    <p>Banned positions are never entered, and each position is reached at its shortest distance first.</p>
  </>} />
}
