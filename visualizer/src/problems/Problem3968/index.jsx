import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MoveWalkView from './MoveWalkView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3968,
  phases: [
    { id: 'count', label: 'Count', description: 'Add up the fixed moves and count the underscores.' },
    { id: 'sign', label: 'Direction', description: 'Pick the side of zero that every underscore should push toward.' },
    { id: 'walk', label: 'Walk', description: 'Replay the moves with underscores resolved.' },
    { id: 'done', label: 'Result', description: 'Report the Manhattan distance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Move string using U, D, L, R and _ (e.g. L_R_U)',
  url: 'https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/',
  complexity: 'O(length) time and O(1) extra space. The visual caps the string at 30 characters.',
  question: "Fixed moves set a position and each wildcard may be any direction; find the largest Manhattan distance from the origin.",
  approaches: [
    { name: "Greedy wildcard direction", intuition: "Send each wildcard in the direction that increases distance from the origin.", time: "O(length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two blanks', input: 'L_R_U' },
    { label: 'Leading blanks', input: '__LLU' },
    { label: "Single blank", input: '_' },
    { label: "Balanced moves", input: 'UD' },
    { label: "Longest allowed string", input: 'UUDDLLRR__UUDDLLRR__UUDDLLRR__' },
    { label: "Long run: 30 moves", input: 'RURL_LR_ULUURRU_LRUDR__R_DUD_R' },
  ],
}

const renderTrace = ({ run, step }) => <MoveWalkView run={run} step={step} />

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

export default function MaximumManhattanDistanceAfterAllMoves() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => (
    <p>Every underscore can add one to the distance from the origin, but only if it moves away from zero. Replaying with the chosen direction keeps every blank useful. {step.message}</p>
  )} />
}
