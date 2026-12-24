import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1561',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with piles (JSON)',
  url: 'https://leetcode.com/problems/maximum-number-of-coins-you-can-get/',
  complexity: 'O(n log n) time for the sort and O(n) space for the sorted copy; the rounds then read every third pile.',
  question: "Pick piles of coins in triples so that you get the maximum number of coins.",
  intuition: 'Sort the piles, then the second value of each top triple is the share you keep.',
  approaches: [
    { name: "Sort and take the middle", intuition: "Sort the piles and take the second largest of each top triple.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six piles', input: '{"piles":[9,1,5,3,8,2]}' },
    { label: 'Repeated values', input: '{"piles":[3,3,8,8,3,1]}' },
    { label: 'Equal piles', input: '{"piles":[1,1,1]}' },
    { label: 'Smallest: three piles', input: '{"piles":[1,2,3]}' },
    { label: 'Largest: 30 piles', input: '{"piles":[1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1]}' },
    { label: 'Long run: 30 piles', input: '{"piles":[32,31,161,381,32,652,781,519,382,672,199,650,592,429,13,874,514,644,653,620,132,531,993,515,529,809,852,248,371,342]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const { ordered, triple, coins, round } = step.snapshot
    const active = new Set(triple ?? [])
    const taken = new Set(Array.from({ length: 3 * (round + 1) }, (_, i) => i))
    return <>
      <div role="img" aria-label="Piles sorted from largest to smallest" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {ordered.map((value, i) => <div key={i} data-pile={i} style={{
          minWidth: 52, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
          border: `${active.has(i) ? 2 : 1}px solid ${i === triple?.[1] ? 'var(--primary)' : 'var(--border)'}`,
          background: i === triple?.[1] ? 'color-mix(in srgb, var(--primary) 22%, var(--surface))' : active.has(i) ? 'var(--surface2)' : 'transparent',
          opacity: taken.has(i) ? 1 : 0.5, color: 'var(--text)',
        }}><div>{value}</div><small>{i === triple?.[0] ? 'Alice' : i === triple?.[1] ? 'you' : i === triple?.[2] ? 'Bob' : ''}</small></div>)}
      </div>
      <p>Your coins so far: <strong>{coins}</strong></p>
      <p>{run.input.piles.length / 3} rounds in total.</p>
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

export default function MaximumCoins() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Key idea:</strong> in each round Bob takes the smallest pile of the group, so you should always pair with Alice's largest and the next largest pile, which Bob cannot take.</p>
    <p><strong>Why the top three:</strong> taking the three largest remaining piles each round gives you the second of each group, and sorting makes this one scan.</p>
  </>} />
}
