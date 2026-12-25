import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2923",
  phases: [
    { id: "setup", label: "Setup", description: "Read the number of teams." },
    { id: "team", label: "Team", description: "Check one team's row." },
    { id: "compare", label: "Compare", description: "Count the wins over the other teams." },
    { id: "result", label: "Result", description: "Report the team that beats every other team." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with key grid (e.g. {"grid": [[0,1],[0,0]]})',
  url: "https://leetcode.com/problems/find-champion-i/",
  complexity: "O(n^2) time and O(n) space for n teams. The visualization caps the grid at 10 teams.",
  question: "Given a win matrix for n teams, find the team that beats every other team.",
  approaches: [
    { name: "Row win count", intuition: "Count the wins in each row and stop at the row whose count is n - 1.", time: "O(n^2)", space: "O(1)" },
    { name: "Candidate elimination", intuition: "Keep one candidate and replace it whenever it loses to the next team; the survivor is the only possible champion.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: '{"grid": [[0,1],[0,0]]}' },
    { label: "Example 2", input: '{"grid": [[0,0,1],[1,0,1],[0,0,0]]}' },
    { label: 'Two teams, no games', input: '{"grid":[[0,0],[0,0]]}' },
    { label: 'One mutual pair', input: '{"grid":[[0,1],[1,0]]}' },
    { label: 'Zero wins anywhere', input: '{"grid":[[0,0,0],[0,0,0],[0,0,0]]}' },
    { label: 'Long run: 10 teams', input: '{"grid":[[0,0,0,0,1,1,0,0,0,1],[0,0,1,0,1,1,0,1,0,0],[1,1,0,1,1,0,1,1,0,1],[1,0,1,0,0,1,1,0,1,0],[0,1,1,0,0,0,1,0,1,1],[1,1,0,0,0,0,0,1,1,1],[0,0,0,1,0,0,0,0,0,1],[0,1,1,1,1,0,0,0,1,0],[1,0,1,1,0,0,0,1,0,1],[1,0,0,1,0,0,1,0,0,0]]}' },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ step }) => <>
      <IndexedSequence label="wins per team" length={step.values.length} valueAt={i => String(step.values[i])}
        active={step.active} roleAt={i => step.marks[i] || ""} />
      <p>{step.summary}</p>
    </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2923() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
