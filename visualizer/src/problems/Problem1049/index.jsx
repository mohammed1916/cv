import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { phases, parseInput, buildTrace, code, python } from './algorithm'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Stone weights as a JSON array, such as [5,3,9,4]',
  url: 'https://leetcode.com/problems/last-stone-weight-ii/',
  complexity: 'O(n * S) time and O(S) space, where S is the total weight. The table only covers sums up to half the total.',
  question: "Split stones into two groups so that the difference of their weight sums is as small as possible.",
  approaches: [
    { name: "Subset sum table", intuition: "Find the reachable sums up to half the total; the reachable sum closest to half gives the smallest difference.", time: "O(n * S)", space: "O(S)" },
  ],
  examples: [
    { label: 'Uneven split', input: '[5,3,9,4]' },
    { label: 'Perfect split', input: '[10,10]' },
    { label: 'Single stone', input: '[8]' },
    { label: 'Wide weight gap', input: '[1,100]' },
    { label: 'Odd count of equal stones', input: '[7,7,7]' },
    { label: 'Largest input: twelve stones of 100', input: '[100,100,100,100,100,100,100,100,100,100,100,100]' },
    { label: 'Long run: 12 stones', input: '[32,15,15,36,16,4,7,22,87,74,7,62]' },
  ],
}

function Sums({ step }) {
  const { reachable, half, best } = step.snapshot
  return <div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {reachable.map((ok, t) => <div key={t} data-sum={t} style={{
        width: 34, padding: '4px 0', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
        border: `${best === t ? 2 : 1}px solid ${best === t ? 'var(--primary)' : 'var(--border)'}`,
        background: ok ? 'var(--surface2)' : 'transparent',
      }}>{t}</div>)}
    </div>
    <p aria-label="Half of the total">{`Sums are checked up to ${half}; shaded sums are reachable by some group.`}</p>
  </div>
}

export default function LastStoneTwoWorkspace() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={({ run, step }) => <>
      <Sums step={step} />
      <output aria-label="Total weight">{`Total ${run.frames[0].snapshot.total}`}</output>
    </>}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Splitting the stones into two groups with sums A and B leaves a final weight of |A - B|. Choosing a group sum no larger than half the total and as large as possible minimises that difference.</p>
    </>}
  />
}
