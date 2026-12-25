import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Head', description: 'The head starts the news at minute zero.' },
    { id: 'spread', label: 'Pass on', description: 'Each employee passes the news to every direct report.' },
    { id: 'done', label: 'Finish', description: 'Return the latest time anyone is informed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, headID, manager and informTime (JSON)',
  url: 'https://leetcode.com/problems/time-needed-to-inform-all-employees/',
  complexity: 'O(n) time and O(n) space for the manager lists. The visualization caps employees at 12.',
  question: "Find the time for news to reach every employee from the head of the company.",
  approaches: [
    { name: "Depth-first from head", intuition: "Pass the time down the manager tree and take the largest time reached.", time: "O(n)", space: "O(n)" },
    { name: "Breadth-first by level", intuition: "Visit employees in layers and track the largest time.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: chain with a branch', input: '{"n":4,"headID":0,"manager":[-1,0,1,1],"informTime":[2,1,0,3]}' },
    { label: 'Chain', input: '{"n":7,"headID":6,"manager":[1,2,3,4,5,6,-1],"informTime":[0,6,5,4,3,2,1]}' },
    { label: "Single employee", input: "{\"n\":1,\"headID\":0,\"manager\":[-1],\"informTime\":[0]}" },
    { label: "Equal branches tie", input: "{\"n\":3,\"headID\":0,\"manager\":[-1,0,0],\"informTime\":[5,0,0]}" },
    { label: "Chain of twelve", input: "{\"n\":12,\"headID\":0,\"manager\":[-1,0,1,2,3,4,5,6,7,8,9,10],\"informTime\":[100,100,100,100,100,100,100,100,100,100,100,100]}" },
    { label: "Long run: 12 employees", input: "{\"n\":12,\"headID\":0,\"manager\":[-1,0,1,1,1,2,0,5,1,4,2,5],\"informTime\":[0,8,60,47,26,63,3,59,87,22,86,100]}" },
  ],
}

export default function InformEmployees() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const informed = Object.keys(step.heard).map(Number)
    const tags = Object.fromEntries(Object.entries(step.heard).map(([id, t]) => [id, `t${t}`]))
    return <>
      <GraphTraversalView title="Manager tree (who hears when)" n={run.input.n} edges={run.edges} directed
        labels={Array.from({ length: run.input.n }, (_, i) => `E${i}`)} current={step.node} visited={informed}
        tags={tags} />
      <output aria-label="Inform state">{step.message}</output>
    </>
  }} renderReasoning={() => <>
    <p>Every employee passes the news to each direct report in turn, but the reports hear it at the same time as each other.</p>
    <p>So an employee hears at the moment their manager heard, plus the manager's own inform time. The answer is the latest hearing.</p>
  </>} />
}
