import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'

const definition = {
  number: '1560',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and rounds (JSON)',
  url: 'https://leetcode.com/problems/most-visited-sector-in-a-circular-track/',
  complexity: 'O(n + m) time for the simulation view, O(1) for the formula; the answer needs only the first and last rounds.',
  question: "Find the sectors visited most often by a marathon on a circular track.",
  intuition: 'Only the first and last rounds decide the answer. The busiest sectors form the clockwise stretch from the start to the finish, split in two when the finish comes before the start.',
  approaches: [
    { name: "Start and end sector formula", intuition: "Only the first and last sectors matter, so compare where the run starts and ends.", time: "O(1)", space: "O(1)" },
  ],
  examples: EDGE_EXAMPLES.map(({ label, input }) => ({ label, input })),
}

const renderVisual = ({ run, step }) => {
    const { n } = run.input
    const { visits, segment, answer } = step.snapshot
    const top = Math.max(0, ...visits)
    const chosen = new Set(answer ?? [])
    return <>
      <div role="img" aria-label="Circular track with visit counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {Array.from({ length: n }, (_, i) => {
          const sector = i + 1
          const entered = segment?.entered?.includes(sector)
          return <div key={sector} data-sector={sector} style={{
            minWidth: 56, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
            border: `${chosen.has(sector) ? 2 : 1}px solid ${chosen.has(sector) ? 'var(--primary)' : 'var(--border)'}`,
            background: entered ? 'color-mix(in srgb, var(--primary) 22%, var(--surface))' : 'transparent', color: 'var(--text)',
          }}><div>sector {sector}</div><small>visits: {visits[i]}{visits[i] === top && top > 0 ? ' (max)' : ''}</small></div>
        })}
      </div>
      <p>{segment ? `Segment ${segment.from} to ${segment.to}.` : 'The run has not moved yet.'}</p>
    </>
  }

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

export default function MostVisitedSector() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Key idea:</strong> the sectors on the clockwise stretch from the first round's sector to the last round's sector are the only busy ones; every other sector is passed fewer times.</p>
    <p><strong>Wrap case:</strong> if the finish sits before the start in numbering, the run passed sector n and returned to 1, so the answer splits into 1 to finish and start to n.</p>
  </>} />
}
