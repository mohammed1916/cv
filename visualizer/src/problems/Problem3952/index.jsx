import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import CoverageRowView from './CoverageRowView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3952,
  phases: [
    { id: 'start', label: 'Start', description: 'No slot is covered before index 0.' },
    { id: 'index', label: 'Index', description: 'Decide where the token here stays or moves left.' },
    { id: 'done', label: 'Result', description: 'Report the best total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with values and tokens (binary string, e.g. {"values":[3,1,4],"tokens":"101"})',
  url: 'https://leetcode.com/problems/maximum-total-value-of-covered-indices/',
  complexity: 'O(n) time and O(1) extra space for the two running totals. The visual caps the row at 12 indices.',
  question: "Each token either stays put or steps one place left; choose moves that maximise the total value of occupied indices.",
  approaches: [
    { name: "Two-state scan", intuition: "Keep the best running total for the state where the token stays and for the state where it steps left.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Stay or move', input: '{"values":[4,2,7,1],"tokens":"0110"}' },
    { label: 'Crowded tokens', input: '{"values":[5,1,3,8,2],"tokens":"11011"}' },
    { label: 'Single value', input: '{"values":[9],"tokens":"1"}' },
    { label: 'Equal values', input: '{"values":[4,4,4],"tokens":"010"}' },
    { label: 'Largest values alternating', input: '{"values":[100,1,100,1,100,1,100,1,100,1,100,1],"tokens":"101010101010"}' },
    { label: 'Long run: 12 values', input: '{"values":[52,93,8,34,96,57,4,26,44,84,59,81],"tokens":"110110011110"}' },
  ],
}

const renderTrace = ({ run, step }) => <CoverageRowView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MaximumTotalValueOfCoveredIndices() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ run, step }) => (
    <p>
      Each index can be claimed by the token there or by the token one step right, and a claimed index adds its value once. Two running totals keep whether the current slot is taken. {run ? `Best total: ${run.result}.` : ''} {step.message}
    </p>
  )} />
}
