import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EXAMPLES } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1465',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Cake as a JSON object',
  url: 'https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/',
  complexity: 'O(H log H + W log W) time for sorting the cut lists, plus O(1) extra space for the gap scan.',
  question: 'Find the largest rectangular piece of cake after making horizontal and vertical cuts.',
  intuition: 'Every cut runs all the way across, so each direction can be measured on its own. The biggest piece is the widest horizontal gap times the widest vertical gap.',
  approaches: [
    { name: 'Sort and take the largest gap', intuition: 'Sort each set of cut positions, add both edges, and multiply the widest gap in each direction.', time: 'O(H log H + W log W)', space: 'O(1) extra' },
  ],
  examples: EXAMPLES.map(({ label, input }) => ({ label, input: JSON.stringify(input) })),
}

const renderVisual = ({ step }) => {
    const s = step.snapshot
    const rail = (label, points, index) => <div key={label} style={{ marginBottom: 12 }}>
      <strong>{label}</strong>
      <div role="img" aria-label={`${label} points`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
        {points.map((p, i) => <span key={i} style={{
          padding: '4px 8px', fontFamily: 'monospace', border: '1px solid var(--border)',
          background: s.axis === label.toLowerCase() && index !== null && (i === index || i === index + 1) ? '#bbf7d0' : 'transparent', color: '#1c1917',
        }}>{p}</span>)}
      </div>
    </div>
    return <>
      {s.points.length > 0 && rail(s.axis === 'vertical' ? 'Vertical' : 'Horizontal', s.points, s.index)}
      <p>{`Best horizontal gap: ${s.best.horizontal}. Best vertical gap: ${s.best.vertical}.`}</p>
      {s.gaps.length > 0 && <p>{`Gaps measured on this axis: ${s.gaps.join(', ')}`}</p>}
    </>
  }
const renderReasoning = () => <>
    <p><strong>Largest piece per axis:</strong> the biggest rectangle takes the biggest gap in each direction, because every cut runs all the way across.</p>
    <p><strong>Edges:</strong> adding 0 and the full length makes the first and last pieces count.</p>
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

export default function MaxAreaAfterCuts() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
