import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2151',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Statement matrix as JSON (0 bad, 1 good, 2 none; diagonal 2)',
  url: 'https://leetcode.com/problems/maximum-good-people-based-on-statements/',
  complexity: 'O(2^n n^2) time for n people by trying every subset; O(n) extra space.',
  question: "Find the largest number of people who can be good, where a good person's statements must all be true.",
  approaches: [
    { name: "Try every subset", intuition: "Assume a subset is good, check each member's statements against that assumption, and keep the largest valid subset.", time: "O(2^n * n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two good people', input: '[[2,1,2],[1,2,0],[2,1,2]]' },
    { label: 'Contradiction', input: '[[2,0],[0,2]]' },
    { label: 'Two people agree', input: '[[2,1],[1,2]]' },
    { label: 'Three people, no statements', input: '[[2,0,0],[0,2,0],[0,0,2]]' },
    { label: 'Everyone says good', input: '[[2,1,1,1,1,1],[1,2,1,1,1,1],[1,1,2,1,1,1],[1,1,1,2,1,1],[1,1,1,1,2,1],[1,1,1,1,1,2]]' },
    { label: 'Long run: 6 people', input: '[[2,0,0,0,0,1],[1,2,1,1,1,0],[0,0,2,0,0,0],[1,0,1,2,0,1],[0,1,0,0,2,1],[0,1,0,1,0,2]]' },
  ],
}

const renderVisual = ({ step }) => (
        <>
          <RecordStateTable label="Recent assumptions (G good, b bad)" columns={['assumption', 'good', 'verdict']} rows={step.rows} activeRow={step.rows.length - 1} />
          <p>Best so far: {step.best}</p>
        </>
      )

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

export default function Problem2151Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each assumption about who is good is tested against the statements made by the people assumed good; the largest consistent count is kept.</p>}
    />
  )
}
