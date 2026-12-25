import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import GraphTraversalView from "../../components/shared/GraphTraversalView";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2924",
  phases: [
    { id: "setup", label: "Setup", description: "Start every team with in-degree 0." },
    { id: "edge", label: "Edges", description: "Each edge a -> b gives b one more stronger opponent." },
    { id: "candidates", label: "Candidates", description: "Find the teams with in-degree 0." },
    { id: "result", label: "Result", description: "Report the unique champion or -1." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with keys n and edges (e.g. {"n": 3, "edges": [[0,1],[1,2]]})',
  url: "https://leetcode.com/problems/find-champion-ii/",
  complexity: "O(n + m) time and O(n) space for n teams and m edges. The visualization caps n at 24 teams.",
  question: "Given n teams and strength edges, find the unique team that no other team is stronger than.",
  approaches: [
    { name: "In-degree count", intuition: "Count incoming edges per team; the champion is the only team with zero incoming edges.", time: "O(n + m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five teams, two rivalries', input: '{"n":5,"edges":[[0,3],[3,4]]}' },
    { label: 'Six teams, four rivalries', input: '{"n":6,"edges":[[1,4],[2,5],[0,1],[3,5]]}' },
    { label: 'One team, no edges', input: '{"n":1,"edges":[]}' },
    { label: 'Two separate pairs', input: '{"n":4,"edges":[[0,1],[2,3]]}' },
    { label: 'Path across 24 teams', input: '{"n":24,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,16],[16,17],[17,18],[18,19],[19,20],[20,21],[21,22],[22,23]]}' },
    { label: 'Long run: 24 teams', input: '{"n":24,"edges":[[0,1],[1,2],[0,3],[0,4],[0,5],[3,6],[0,7],[4,8],[8,9],[7,10],[3,11],[5,12],[9,13],[5,14],[2,15],[15,16],[6,17],[13,18],[1,19],[17,20],[5,21],[8,22],[3,23]]}' },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ step }) => <GraphTraversalView title="Strength graph" n={step.n} edges={step.edges}
      directed tags={step.tags} current={step.current} neighbour={step.neighbour} done={step.done} showFrontier={false} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2924() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
