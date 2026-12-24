import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Pairs', description: 'List every ordered home and away pair.' },
    { id: 'place', label: 'Place', description: 'Put the next pair on the next day.' },
    { id: 'skip', label: 'Skip', description: 'This pair shares a team with yesterday.' },
    { id: 'backtrack', label: 'Undo', description: 'The branch is a dead end; remove the last pair.' },
    { id: 'found', label: 'Complete', description: 'Every ordered pair is placed.' },
    { id: 'done', label: 'Result', description: 'Return the schedule or an empty list.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (teams, 2 to 4 in this visual)',
  url: 'https://leetcode.com/problems/generate-schedule/',
  complexity: 'Backtracking over n(n-1) ordered pairs. The visualization caps n at 4.',
  question: "Generate a schedule that pairs every ordered pair of distinct teams exactly once.",
  approaches: [
    { name: "Backtracking over pairs", intuition: "Place pairs one at a time and undo choices that lead to dead ends.", time: "exponential", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Three teams', input: '{"n":3}' },
    { label: 'Four teams', input: '{"n":4}' },
    { label: 'Two teams', input: '{"n":2}' },
    { label: 'Three teams', input: '{"n":3}' },
    { label: 'Largest team count', input: '{"n":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Days" length={step.slots.length} valueAt={i => step.slots[i]} active={step.at >= 0 ? step.at : -1}
      roleAt={i => (i < step.at + 1 && step.slots[i] !== '·' ? 'placed' : '')} />
    <output aria-label="Schedule status">{`${run.input.n} teams, ${step.slots.filter(slot => slot !== '·').length} of ${step.slots.length} matches placed, ${step.ok === false ? 'backtracking' : step.ok ? 'complete' : 'searching'}`}</output>
    <RecursiveCallTree label="Search tree" emptyLabel="No pairs yet."
      nodes={run.tree.slice(0, step.treeCount).map(node => (step.returnedIds.includes(node.id) ? { ...node, decision: 'pruned', pruneReason: 'dead end' } : node))}
      activeNodeId={step.nodeId ?? null}
      getTitle={node => node.choice} getSubtitle={node => node.subtitle} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GenerateSchedule() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every pair of distinct teams gives two fixtures, one with each side hosting. Counting them all leaves n(n-1) fixtures to fit onto days.</p>
    <p>Place one pair per day. If the pair shares a team with the previous day, skip it. When no pair fits, undo the last placement and try another.</p>
  </>} />
}
