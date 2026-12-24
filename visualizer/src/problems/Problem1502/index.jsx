import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1502',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr (JSON)',
  url: 'https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/',
  complexity: 'O(n log n) time for the sort and O(n) for the gap check, with O(n) space for the sorted copy.',
  question: 'Decide whether the values can be rearranged into an arithmetic progression.',
  intuition: 'Sorting gives the only order worth testing, and the first gap fixes the step. One mismatched gap rules the values out.',
  approaches: [
    { name: 'Sort and check gaps', intuition: 'Sort the values and check that every adjacent gap is the same.', time: 'O(n log n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Shuffled progression', input: '{"arr":[14,-6,6,2,10,-2]}' },
    { label: 'Early mismatch', input: '{"arr":[10,2,7,4]}' },
    { label: 'Negative steps', input: '{"arr":[9,3,-3,-9]}' },
    { label: 'Repeated values', input: '{"arr":[1,1,2]}' },
    { label: 'All equal', input: '{"arr":[5,5,5]}' },
    { label: 'Two values', input: '{"arr":[-20,30]}' },
  ],
}

const MATCH = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const MISMATCH = 'color-mix(in srgb, var(--primary) 45%, var(--surface2))'

const renderVisual = ({ step }) => {
      const { sorted, pos, step: requiredGap, gap, ok } = step.snapshot
      return <>
        <section aria-label="Sorted values and gaps">
          <h3>Sorted values and the gap between neighbours</h3>
          <div role="img" aria-label="Sorted values and gaps" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            {sorted.map((value, i) => {
              const isCompared = pos !== null && i === pos
              const gapHere = i > 0 ? value - sorted[i - 1] : null
              const gapTone = !isCompared || gapHere === null ? 'transparent' : ok ? MATCH : MISMATCH
              return <div key={i} style={{ textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)' }}>
                <small style={{ display: 'block', height: 16, color: 'var(--text-muted)' }}>{gapHere === null ? '' : `gap ${gapHere}`}</small>
                <div style={{
                  minWidth: 52, padding: '6px 8px', boxSizing: 'border-box',
                  border: `${isCompared ? 2 : 1}px solid ${isCompared ? 'var(--text)' : 'var(--border)'}`,
                  background: gapTone,
                }}>{value}</div>
              </div>
            })}
          </div>
        </section>
        <p>{requiredGap === null || requiredGap === undefined ? 'The required gap is not known yet.' : `Required gap, from the first two sorted values: ${requiredGap}.`}</p>
        <p>{gap === null || gap === undefined ? 'No neighbouring pair is compared yet.' : `Comparing a gap of ${gap} with the required gap of ${requiredGap}: ${ok ? 'they match.' : 'they differ.'}`}</p>
      </>
    }
const renderReasoning = () => <>
      <p><strong>Sort first:</strong> in a progression the sorted order is the only order where neighbours differ by the same step, so sorting loses nothing.</p>
      <p><strong>One check:</strong> compare each neighbouring gap with the first gap; any mismatch rules the sequence out.</p>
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

export default function ArithmeticFromSequence() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
