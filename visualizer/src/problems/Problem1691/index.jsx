import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { examples } from './learningSteps.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1691',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Boxes as [length, width, height] (JSON array)',
  url: 'https://leetcode.com/problems/maximum-height-by-stacking-cuboids/',
  complexity: 'O(n^2) time after sorting the boxes, and O(n) extra space.',
  question: "Stack cuboids, rotating each freely, to maximise the total height where each box sits on a larger one.",
  approaches: [
    { name: "Sort then longest chain DP", intuition: "Sort the dimensions of each box, sort the boxes, and run a longest-chain DP for fits.", time: "O(n^2)", space: "O(n)" },
  ],
  examples,
}

const row = (current, chain) => ({
  display: 'grid', gridTemplateColumns: '120px 1fr 110px 110px', gap: 8, alignItems: 'center', padding: '4px 8px', fontFamily: 'monospace',
  borderRadius: 6, border: `1px solid ${current ? 'var(--primary)' : 'var(--border)'}`,
  background: chain ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
})

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { ordered, best, current, from, chain, boxes } = step.snapshot
    if (!ordered) return <>
      <p>Sorting the sides of each box. The largest side will be the height.</p>
      <ul style={{ fontFamily: 'monospace' }}>{(boxes ?? []).map((b, i) => <li key={i}>{b.join(' x ')}</li>)}</ul>
    </>
    const chainSet = new Set((chain ?? []).map(b => b.join('x')))
    const maxHeight = best ? Math.max(1, ...best) : 1
    return <>
      <div role="img" aria-label="Boxes in order" style={{ display: 'grid', gap: 4 }}>
        <div style={{ ...row(false, false), fontWeight: 700 }}><span>box</span><span>stack height</span><span>below</span><span>tallest</span></div>
        {ordered.map((box, i) => {
          const done = best && best[i] !== undefined
          const onChain = chainSet.has(box.join('x'))
          return <div key={i} style={row(i === current, onChain)}>
            <span>{box.join(' x ')}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span aria-hidden style={{ display: 'inline-block', height: 10, width: done ? `${(best[i] / maxHeight) * 100}%` : 0, background: 'var(--primary)' }} />
              {done ? best[i] : '-'}
            </span>
            <span>{from && from[i] >= 0 ? ordered[from[i]].join(' x ') : (done ? 'base' : '-')}</span>
            <span>{onChain ? 'in stack' : ''}</span>
          </div>
        })}
      </div>
      {chain && chain.length > 0 && <p style={{ marginTop: 10 }}>Tallest stack, bottom to top: {chain.map(b => b.join(' x ')).join(' → ')}</p>}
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

export default function StackingCuboids() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p><strong>Key idea:</strong> a box can sit on another only if, once both are sorted, every side fits. Boxes can be turned, so sorting each box removes the choice of orientation for that test.</p>
    <p><strong>Chain:</strong> {step.snapshot.chain ? step.snapshot.chain.map(b => b.join(' x ')).join(' then ') : 'the chain is built as the boxes are processed'}.</p>
  </>} />
}
