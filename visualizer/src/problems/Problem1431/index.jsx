import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1431',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with candies and extraCandies (JSON)',
  url: 'https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/',
  complexity: 'O(n) time and O(n) output: one maximum scan, then one comparison per child.',
  question: 'For each child, check whether adding the extra candies makes them have the most.',
  intuition: 'Every child is measured against one shared bar, the greatest original count. Find that bar once, then give each child the extra candies in imagination and compare.',
  approaches: [
    { name: 'Compare with the maximum', intuition: 'Find the maximum once and compare each child to it after adding the extras.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed counts', input: '{"candies":[1,4,2,6],"extraCandies":2}' },
    { label: 'Two children at zero', input: '{"candies":[0,7],"extraCandies":0}' },
    { label: 'Close race', input: '{"candies":[9,9,8,3],"extraCandies":1}' },
    { label: 'Equal counts', input: '{"candies":[5,5,5],"extraCandies":0}' },
    { label: 'Spread with a big bonus', input: '{"candies":[3,0,100,42,17],"extraCandies":60}' },
    { label: 'Ties after the bonus', input: '{"candies":[10,10,4,3],"extraCandies":6}' },
  ],
}

const bar = { display: 'grid', gridTemplateColumns: '44px 1fr 56px', gap: 8, alignItems: 'center', color: 'var(--text)', fontFamily: 'monospace', fontSize: 13 }

const renderVisual = ({ run, step }) => {
  const { candies, extraCandies } = run.input
  const { current, best, flags = [] } = step.snapshot
  const max = Math.max(1, ...candies.map(c => c + extraCandies))
  const pct = v => `${(v / max) * 100}%`
  return <>
    <p style={{ color: 'var(--text)' }}>Extra candies: {extraCandies}. Greatest original count: <strong>{best}</strong>. A child is flagged when their count plus extra reaches {best}.</p>
    <div role="img" aria-label="Candies per child with the extra added" style={{ display: 'grid', gap: 6, marginBottom: 10 }}>
      {candies.map((count, i) => {
        const isCurrent = i === current
        const flagged = i < flags.length ? flags[i] : null
        return <div key={i} style={{ ...bar, opacity: current !== null && i > current ? 0.5 : 1 }}>
          <span>child {i}</span>
          <div style={{ position: 'relative', height: 16, borderRadius: 4, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
            <div style={{ width: pct(count), height: '100%', background: 'var(--text)', opacity: 0.35, borderRadius: 4 }} />
            <div style={{ position: 'absolute', top: -3, bottom: -3, left: pct(count + extraCandies), width: 3, background: isCurrent ? 'var(--primary)' : 'var(--text)' }} />
            <div style={{ position: 'absolute', top: -6, bottom: -6, left: pct(best), width: 2, background: 'var(--primary)', opacity: 0.6 }} />
          </div>
          <span>{count}{flagged === null ? '' : flagged ? ' yes' : ' no'}</span>
        </div>
      })}
    </div>
    <p style={{ color: 'var(--text)' }}>Bars show the original count; the tick is the count after the extra candies. The highlighted line marks the greatest count {best}.</p>
    <p style={{ color: 'var(--text)' }}>{step.message}</p>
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

export default function KidsWithGreatestCandies() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>One target:</strong> every child is compared against the same number, the greatest count, so the largest value is found once.</p>
    <p><strong>Extra is added first:</strong> the test is count plus extra compared with the largest count, not the largest count plus extra.</p>
  </>} />
}
