import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import HealthView from './HealthView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2214',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with damage and armor, e.g. {"damage":[6],"armor":4}',
  url: 'https://leetcode.com/problems/minimum-health-to-beat-game/',
  complexity: 'O(n) time and O(1) extra space. The page caps the game at 10 levels.',
  question: "Find the minimum starting health so the player survives every level, given one armor that blocks the largest hit once.",
  approaches: [
    { name: "Put the armor on the largest hit", intuition: "Track the total damage and subtract the largest single hit, since the armor is best used on that level.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single level, partly absorbed', input: '{"damage":[6],"armor":4}' },
    { label: 'Armor beyond every hit', input: '{"damage":[4,9,2,8],"armor":12}' },
    { label: 'Armor below the largest hit', input: '{"damage":[5,1,6],"armor":2}' },
    { label: 'Tied largest hits', input: '{"damage":[7,7],"armor":3}' },
    { label: 'Fully blocked hit', input: '{"damage":[1],"armor":1}' },
    { label: 'Ten levels, armor used once', input: '{"damage":[2,2,2,2,2,2,2,2,2,2],"armor":2}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <HealthView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2214Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
