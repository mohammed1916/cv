import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1446',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase string',
  url: 'https://leetcode.com/problems/consecutive-characters/',
  complexity: 'O(n) time and O(1) extra space: one pass with a running count.',
  question: 'Find the length of the longest run of the same character.',
  intuition: 'Each letter only needs its neighbour: a match grows the current run, and a mismatch starts a new one. Keeping the largest count seen gives the answer.',
  approaches: [
    { name: 'One pass with running count', intuition: 'Count the current run and keep the best length.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Mixed run lengths', input: 'kkeqqqqqxk' },
    { label: 'Alternating pair', input: 'pqpqpq' },
    { label: 'Two short runs', input: 'sunnyy' },
    { label: 'Single letter', input: 'z' },
    { label: 'Full length: 200 equal letters', input: 'w'.repeat(200) },
    { label: 'Run that resets', input: 'ddbbbdd' },
  ],
}

const renderVisual = ({ step }) => {
      const { s, index, run: runLength, best, runStart, bestStart, bestEnd } = step.snapshot
      const current = index ?? -1
      const roleAt = i => {
        const parts = []
        if (current >= 0 && i === runStart) parts.push('l')
        if (current >= 0 && i === current) parts.push('r')
        if (i >= bestStart && i <= bestEnd && best > 0) parts.push('best')
        return parts.join(' ')
      }
      return <>
        <IndexedSequence label="Characters, with the current run from l to r" length={s.length} active={current}
          valueAt={i => s[i]} roleAt={roleAt} />
        <p style={{ color: 'var(--text)' }}>Current run: {runLength} (from {runStart} to {current}) · Best run: {best} (from {bestStart} to {bestEnd})</p>
        <p style={{ color: 'var(--text)' }}>{step.message}</p>
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Run:</strong> a block of the same character. The l and r markers bound the current run, and the best marker shows the longest one found so far.</p>
      <p>{step.snapshot.same === null ? 'The first character starts a run.' : step.snapshot.same ? 'This character matches its neighbour, so the run grows.' : 'This character differs, so a new run starts and l moves to it.'}</p>
    </>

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

export default function ConsecutiveCharacters() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
