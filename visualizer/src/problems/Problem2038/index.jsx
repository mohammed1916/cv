import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2038',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Line of A and B pieces (JSON)',
  url: 'https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/',
  complexity: 'O(n) time: each interior piece is checked against its neighbours once.',
  question: "Decide whether Alice wins a game of removing pieces whose neighbours have the same colour, where a removal keeps the other player's options.",
  approaches: [
    { name: "Count runs", intuition: "Count the removable pieces of each colour in a run; the winner is determined by which count is larger.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Bob ahead', input: '{"colors":"BBBABBB"}' },
    { label: 'Alice plays', input: '{"colors":"AAAABA"}' },
    { label: 'Tie', input: '{"colors":"ABAB"}' }, { label: "Single move", input: "{\"colors\":\"A\"}" }, { label: "Equal split", input: "{\"colors\":\"AABB\"}" }, { label: "Longest split", input: "{\"colors\":\"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBB\"}" }, { label: "Long run: 60 moves", input: "{\"colors\":\"BBABAABBAABAABBAAABAAAAABBBABBBBAABABBBABABBABBABABBABABBBAA\"}" },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { colors, l, r, index, alice, bob } = step.snapshot
    return <>
      <IndexedSequence label="Pieces" length={colors.length} valueAt={i => colors[i]} active={index}
        roleAt={i => (i === l && l >= 0 ? 'l' : '') + (i === index && index >= 0 ? ' middle' : '') + (i === r && r < colors.length && index >= 0 ? ' r' : '')} />
      <p>Alice moves: <strong>{alice}</strong> · Bob moves: <strong>{bob}</strong>.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function RemoveColoredPieces() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>A piece can be removed only when it and both neighbours share its colour, so each such middle piece is one move for its owner, and the player with more moves wins.</p>}
    />
  )
}
