import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import Problem3851View from './Problem3851View'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Group', description: 'Collect each user\'s requests.' },
    { id: 'user', label: 'User', description: 'Start a user\'s timeline in time order.' },
    { id: 'check', label: 'Check', description: 'Test whether this request fits the limit.' },
    { id: 'keep', label: 'Keep', description: 'The request fits, so retain it.' },
    { id: 'drop', label: 'Drop', description: 'Keeping it would overfill some window.' },
    { id: 'done', label: 'Result', description: 'Report the retained total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with k, span and requests ([user, time] pairs)',
  url: 'https://leetcode.com/problems/maximum-requests-without-violating-the-limit/',
  complexity: 'O(n log n) time for sorting the requests, O(n) extra space. Users are independent, so each timeline is handled alone. The visualization caps the input at 14 requests.',
  question: "Keep as many requests as possible so that no user has more than k kept requests in any window.",
  approaches: [
    { name: "Sort and greedily keep", intuition: "Users are independent, so sort each timeline and keep requests while the window limit holds.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two users', input: '{"k":2,"span":5,"requests":[["ana",1],["ana",3],["ana",4],["ben",2],["ana",9],["ben",3],["ben",4],["ben",5]]}' },
    { label: 'Tight limit', input: '{"k":1,"span":3,"requests":[["max",0],["max",2],["max",4],["max",9],["max",10]]}' },
    { label: 'Single request', input: '{"k":1,"span":0,"requests":[["ana",0]]}' },
    { label: 'Equal times, one user', input: '{"k":2,"span":4,"requests":[["ana",5],["ana",5],["ana",5]]}' },
    { label: 'Largest span and time', input: '{"k":5,"span":20,"requests":[["max",0],["max",20],["max",40]]}' },
    { label: 'Long run: 14 requests', input: '{"k":3,"span":12,"requests":[["cy",15],["ben",7],["ben",1],["ben",1],["ana",32],["ana",18],["cy",33],["ben",12],["ben",4],["ben",24],["cy",29],["ana",34],["ana",5],["cy",12]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <Problem3851View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem3851Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Keeping the earliest feasible times is optimal: each kept time is no later than the matching kept time of any other valid choice, so no window can be overfilled later.</p>
  </>} />
}
