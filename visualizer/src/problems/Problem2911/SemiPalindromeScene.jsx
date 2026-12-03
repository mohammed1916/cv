// Focused teaching view for the semi-palindrome cost and partition DP.
// Shows only the substring, block grouping, compared pair, or cut and piece that the current operation touches.
// The complete cost matrix, buffers and DP table remain in the full view.

const COST_KINDS = ['divisor', 'blocks', 'recurrence', 'offset-start', 'pair', 'offset-end', 'store', 'rotate']
const DP_KINDS = ['dpSetup', 'dpPieces', 'dpEnd', 'dpSkip', 'dpCandidate', 'dpStore']

const chip = (active, extra = {}) => ({
  display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 8px', boxSizing: 'border-box',
  fontFamily: 'monospace', color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  ...extra,
})

const cell = (state) => ({
  display: 'grid', placeItems: 'center', width: 34, height: 40, boxSizing: 'border-box',
  fontFamily: 'monospace', fontSize: 16, color: 'var(--text)',
  border: state === 'pair' ? '2px solid var(--text)' : '1px solid var(--border)',
  background: state === 'mismatch' ? 'color-mix(in srgb, #ef4444 40%, transparent)'
    : state === 'pair' ? 'color-mix(in srgb, var(--primary) 40%, transparent)'
    : state === 'inside' ? 'color-mix(in srgb, var(--primary) 14%, transparent)'
    : state === 'outside' ? 'transparent' : 'var(--surface2)',
  opacity: state === 'outside' ? 0.45 : 1,
})

// The string with optional block boundaries (every d characters) and a highlighted range [from, to).
function Letters({ s, from = null, to = null, blockSize = null, pair = [], mismatch = false }) {
  const cells = []
  for (let index = 0; index < s.length; index++) {
    const inRange = from !== null && index >= from && index < to
    const isPair = pair.includes(index)
    const state = isPair ? (mismatch ? 'mismatch' : 'pair') : inRange ? 'inside' : from !== null ? 'outside' : 'plain'
    const boundary = blockSize && index > 0 && index % blockSize === 0 && inRange
    cells.push(<div key={index} style={{ display: 'grid', justifyItems: 'center', gap: 2, marginLeft: boundary ? 10 : 0 }}>
      <span data-index={index} style={cell(state)}>{s[index]}</span>
      <small style={{ color: 'var(--text-dim)' }}>{index}</small>
    </div>)
  }
  return <div aria-label="Input string" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'start' }}>{cells}</div>
}

function CostScene({ focus }) {
  const { kind, s, d, blocks, left, right, innerCost, changes, i, j, leftChar, rightChar, mismatch, bestCost, divisorCost, oldCost, improved, bufferLayers, offset } = focus
  const inRange = left !== null
  return <section aria-label="Semi-palindrome cost focus" style={{ display: 'grid', gap: 12 }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {d !== null && <span style={chip(true)} data-d={d}>block size d = {d}</span>}
      {blocks !== null && <span style={chip(false)} data-blocks={blocks}>{blocks} blocks</span>}
      {inRange && <span style={chip(false)}>substring s[{left}:{right}]</span>}
      {offset !== null && i !== null && <span style={chip(false)}>residue {offset}</span>}
    </div>
    <Letters s={s} from={inRange ? left : null} to={inRange ? right : null} blockSize={inRange ? d : null}
      pair={i !== null && j !== null ? [i, j] : []} mismatch={!!mismatch} />
    {i !== null && j !== null && <output aria-label="Compared pair">
      {`s[${i}] = "${leftChar}" and s[${j}] = "${rightChar}" ${mismatch ? 'differ: one change' : 'match: no change'}`}
    </output>}
    {kind === 'recurrence' && <output aria-label="Inner cost">
      {blocks >= 4 ? `Inner cost from two_back: ${innerCost}` : 'Base case: the inside is one block, so its cost is 0'}
    </output>}
    {changes !== null && kind !== 'store' && kind !== 'rotate' && <div aria-label="Running total" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <small>running total</small><span style={chip(true)}>{changes}</span>
    </div>}
    {kind === 'store' && <output aria-label="Cost matrix entry">
      {`cost[${left}][${right}] ${oldCost === null ? 'is set to' : (improved ? `improves ${oldCost} to` : `keeps ${oldCost}, divisor gives`)} ${improved || oldCost === null ? bestCost : divisorCost}`}
    </output>}
    {kind === 'rotate' && bufferLayers && <div aria-label="Buffer layers" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <span style={chip(false)}>two_back: layer {bufferLayers.twoBack ?? 'empty'}</span>
      <span style={chip(false)}>one_back: layer {bufferLayers.oneBack ?? 'empty'}</span>
      <span style={chip(false)}>current: free</span>
    </div>}
  </section>
}

function PartitionScene({ focus }) {
  const { kind, s, k, pieces, end, start, minStart, minEnd, previousValue, segmentCost, candidate, best, bestStart, improved } = focus
  const pieceFrom = ['dpCandidate', 'dpSkip'].includes(kind) ? start : (kind === 'dpStore' && bestStart !== null ? bestStart : null)
  const pieceTo = pieceFrom !== null ? end : null
  return <section aria-label="Partition DP focus" style={{ display: 'grid', gap: 12 }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {pieces !== null && <span style={chip(true)}>row p = {pieces} of {k}</span>}
      {minStart !== null && <span style={chip(false)}>earliest start {minStart}</span>}
      {minEnd !== null && kind !== 'dpSetup' && <span style={chip(false)}>earliest end {minEnd}</span>}
    </div>
    <Letters s={s} from={pieceFrom} to={pieceTo} />
    {kind === 'dpEnd' && end !== null && <output aria-label="Prefix end">{`Fill dp[${pieces}][${end}]: prefix s[0:${end}] = "${s.slice(0, end)}"`}</output>}
    {kind === 'dpSkip' && <output aria-label="Skipped start">{`Skip start ${start}: dp[${pieces - 1}][${start}] is unknown.`}</output>}
    {kind === 'dpCandidate' && <div aria-label="Candidate" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
      <span style={chip(false)}>dp[{pieces - 1}][{start}] = {previousValue}</span>
      <span style={chip(false)}>+ cost(s[{start}:{end}]) = {segmentCost}</span>
      <span style={chip(true)}>= {candidate}</span>
      {improved && <small>new minimum, best start {start}</small>}
    </div>}
    {kind === 'dpStore' && <output aria-label="Stored cell">{`dp[${pieces}][${end}] = ${best === null ? 'unknown' : best}, from start ${bestStart}`}</output>}
    {kind === 'dpSetup' && <output aria-label="Base case">dp[0][0] = 0; every other cell starts unknown.</output>}
  </section>
}

function ResultScene({ focus }) {
  const { s, result, partitions, k } = focus
  return <section aria-label="Partition result" style={{ display: 'grid', gap: 12 }}>
    <output aria-label="Answer">{`Answer: ${result} change${result === 1 ? '' : 's'} for ${k} piece${k === 1 ? '' : 's'}`}</output>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {(partitions ?? []).map((piece, index) => <span key={index} style={chip(true, { flexDirection: 'column', alignItems: 'flex-start' })} data-piece={index}>
        <strong>{piece.text}</strong><small>s[{piece.start}:{piece.end}] costs {piece.cost}</small>
      </span>)}
    </div>
    <Letters s={s} />
  </section>
}

export default function SemiPalindromeScene({ focus }) {
  if (focus.kind === 'result') return <ResultScene focus={focus} />
  if (COST_KINDS.includes(focus.kind)) return <CostScene focus={focus} />
  if (DP_KINDS.includes(focus.kind)) return <PartitionScene focus={focus} />
  return null
}
