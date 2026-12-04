// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes (operation lists). None is copied from a problem statement.
export const edgeExamples = {
  single: [['update', [5, 7]], ['current'], ['maximum'], ['minimum']],
  replaceLatest: [['update', [2, 4]], ['update', [6, 9]], ['update', [6, 3]], ['current'], ['maximum']],
  olderCorrection: [['update', [1, 8]], ['update', [4, 6]], ['update', [1, 2]], ['current'], ['minimum'], ['maximum']],
  equalPrices: [['update', [1, 7]], ['update', [2, 7]], ['maximum'], ['minimum'], ['current']],
  outOfOrder: [['update', [10, 5]], ['update', [3, 9]], ['current']],
  bounds: [['update', [1, 1000]], ['update', [2, 1]], ['maximum'], ['minimum']],
}

// Implementation scene id -> the trace phase whose frames it narrates.
const IMPLEMENTATION = {
  'impl-start': 'start',
  'impl-update': 'update',
  'impl-query': 'query',
  'impl-done': 'done',
}

const PHASE_NOTE = {
  start: 'The map begins empty, so the latest timestamp is zero and no query can read a price yet.',
  update: 'The timestamp is the key, so a correction replaces the old price rather than adding a second record. The latest timestamp only moves forward when this timestamp is larger.',
  query: 'Current reads the price at the latest timestamp. Maximum and minimum scan every stored price, so they always reflect the corrections.',
  done: 'The answers are returned in the order the queries appeared. Each one was computed from the state at its own point in the operations.',
}

const TEXT = {
  'input-output': 'The input is a list of operations: updates that set a price at a timestamp, and queries for current, maximum, or minimum. The output is one answer for each query, in order. The first operation must be an update.',
  'expected-answer': 'Each query produces one number from the state built by the updates before it. The expected answer is therefore the list of query results, not a single value for the whole input.',
  'rule-correction': 'A later update for the same timestamp replaces the earlier price, so the record holds the corrected value. The timestamp identifies a record, and the order of operations decides which price is current. Each query sees the corrections that came before it.',
  'edge-first-update': 'The first operation must be an update, because a query on an empty record has no price to report. A list that starts with a query is rejected before the trace runs. Inventing an answer would hide the missing data.',
  'edge-same-price-overwrite': 'Overwriting a timestamp with the same price leaves every query unchanged. The record is still one timestamp with one price. No special handling is needed for this case.',
  'intuition-keyed-record': 'Use the timestamp as the key of a map, so the price for that time is stored once. A correction is just another write to the same key. This keeps the data correct without any clean-up step.',
  'intuition-latest': 'The current price belongs to the greatest timestamp seen so far, not to the most recent operation. A running maximum of timestamps finds it in constant time. An update at an older time leaves that answer alone.',
  'intuition-extrema': 'Maximum and minimum depend on every stored price, including corrected ones. A value that was overwritten must not keep influencing the answer. Recomputing from the stored values keeps the answers honest after every correction.',
  'alt-replay-log': 'Keep every update in a list and replay the list for each query. This is simple to get right. The cost is that each query walks through all updates so far.',
  'alt-two-heaps': 'Keep a max heap and a min heap of price and timestamp pairs, plus a map of current prices. When a heap top no longer matches the map, it is discarded lazily. This gives logarithmic updates, at the cost of more bookkeeping.',
  'alt-ordered-map': 'An ordered map keyed by timestamp gives the latest key directly. Extremes still need a second structure over the prices, or a scan. This trades simpler code for a more complex data structure.',
  'chosen-strategy': 'Use a map from timestamp to price, a running latest timestamp, and a scan of the stored prices for maximum and minimum. This follows the trace step by step and is easy to check. Its maximum and minimum queries cost time proportional to the number of stored prices.',
  'edge-single-update': 'With one timestamp, the current, maximum, and minimum answers all come from the only stored record. Every query has to agree with that record. The example below shows the three answers.',
  'edge-replace-latest': 'Here the correction targets the latest timestamp, so the current price changes too. The record at that timestamp is overwritten, and the latest timestamp does not move. The example shows the new price answering the current query.',
  'edge-older-correction': 'Correcting an older timestamp does not change the current price, because a newer timestamp still exists. The maximum and minimum can still change, because a stored value has moved. The example shows the answers after that correction.',
  'edge-equal-prices': 'Two timestamps can carry the same price and remain two separate records. Maximum and minimum both report that shared price. The example checks that equal prices are not merged.',
  'edge-out-of-order': 'Updates can arrive with timestamps out of order. The current price is the one with the greatest timestamp, which here is 10 even though it was not the last update. The example checks that answer.',
  'edge-price-bounds': 'Prices range from 1 to 1000, so the extremes can sit at either end. The example uses both ends to check that maximum and minimum read the stored values correctly.',
}

// One beat per frame for the implementation scenes; a text beat when no frame has the scene's phase.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[phase]}`, step }))
    return [{ title: scene.title, narration: `No ${phase} step runs for this input, so this scene only describes it. ${PHASE_NOTE[phase]}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
