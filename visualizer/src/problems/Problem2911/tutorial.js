// Authored teaching for the two-stage solver. Each scene names the real substring, block size and DP values behind the operation.
const reasons = {
  setup: ['Start with unknown substring costs', 'No divisor has been checked yet, so every substring cost is unknown. Infinity marks each cell that has no cost, so the partition DP can never pick a piece whose cost has not been computed.'],
  divisor: ['Fix one block size d', 'A substring is a semi-palindrome when some block size d, which divides its length and is smaller than it, makes every residue class read as a palindrome. One d is tried at a time so its rolling buffers can be reused.'],
  blocks: ['Grow the substring by one block', 'A substring of B blocks is checked as the outer pair of its residue classes plus the cost of its inner substring. Growing B by one block lets the answer reuse the answer for B minus two blocks.'],
  recurrence: ['Read the inner substring cost', 'With four or more blocks, the inside of this substring (B minus two blocks, same block size) has already been priced in two_back. Reusing it means only the outer pairs remain to be compared.'],
  'offset-start': ['Pick a residue class', 'Characters that share a remainder modulo d form one palindrome check. The outermost characters of this class are the only pair not already covered by the inner cost.'],
  pair: ['Compare the outer pair', 'This pair is the only new comparison for this residue class. Its inner pairs were counted through the inner cost, so counting this pair once keeps the total exact.'],
  'offset-end': ['This residue class is finished', 'Its mismatch, if any, is now part of the total. The next residue class starts from its own first character, so no pair is counted twice.'],
  store: ['Keep the cheapest divisor', 'A substring may be a semi-palindrome under several block sizes. The cost matrix keeps the smallest total, so the DP later uses the cheapest valid change count for this piece.'],
  rotate: ['Rotate the buffers, not the data', 'The layer just finished becomes one_back, and the old one_back becomes two_back. Swapping references costs nothing, and the old two_back buffer is reused for the next layer.'],
  dpSetup: ['Start the partition table', 'dp[p][end] is the fewest changes needed to split the first end characters into p valid pieces. dp[0][0] is zero because an empty prefix costs nothing; every other entry starts unknown.'],
  dpPieces: ['Set the legal boundaries for this row', 'A valid piece has at least two characters. p pieces need at least 2p characters, and the previous p minus one pieces need 2(p - 1) before the last piece can start.'],
  dpEnd: ['Choose a prefix length for this row', 'This end is the length of the prefix that row p has to cover. The last piece must start at or after the previous row\'s boundary and leave at least two characters.'],
  dpSkip: ['Skip an impossible earlier cut', 'dp[p - 1][start] is unknown, so no arrangement of p - 1 pieces reaches this start. A last piece from here cannot complete a valid partition.'],
  dpCandidate: ['Price this last piece', 'The total is the best cost for the earlier cut plus the cost of making this last piece a semi-palindrome. The smallest total over all starts becomes the value for this end.'],
  dpStore: ['Store the best cut for this end', 'dp[p][end] now holds the minimum over every valid last piece. The recorded start lets the answer be traced backward into actual pieces.'],
  result: ['Read the answer and its pieces', 'dp[k][n] is the fewest changes needed to split the whole string into k semi-palindromes. Following the recorded starts backward gives the pieces that achieve it.'],
}

export function semiPalindromeTutorial({ run, step }) {
  const kind = reasons[step.kind] ? step.kind : 'setup'
  let [title, reason] = reasons[kind]
  // The recurrence only reads two_back for four or more blocks; two or three blocks have a zero inner cost.
  if (kind === 'recurrence' && step.blocks < 4) {
    title = 'Use the base case: no inner cost'
    reason = `With ${step.blocks} blocks the inside has at most one block, which is a single block of the same length, so its cost is zero. Only the outer pairs are compared.`
  }
  const s = run?.input?.s ?? ''
  const focus = {
    kind,
    s,
    k: run?.input?.k ?? null,
    d: step.d ?? null,
    blocks: step.blocks ?? null,
    left: step.left ?? null,
    right: step.right ?? null,
    innerCost: step.innerCost ?? null,
    innerIndex: step.innerIndex ?? null,
    offset: step.offset ?? null,
    i: step.leftIndex ?? null,
    j: step.rightIndex ?? null,
    leftChar: step.leftChar ?? null,
    rightChar: step.rightChar ?? null,
    mismatch: step.mismatch ?? null,
    changes: step.changes ?? null,
    bestCost: step.bestCost ?? null,
    divisorCost: step.divisorCost ?? null,
    oldCost: step.oldCost ?? null,
    improved: step.improved ?? null,
    bufferLayers: step.bufferLayers ?? null,
    pieces: step.pieces ?? null,
    end: step.end ?? null,
    start: step.start ?? null,
    minStart: step.minStart ?? null,
    minEnd: step.minEnd ?? null,
    previousValue: step.previousValue ?? null,
    segmentCost: step.segmentCost ?? null,
    candidate: step.candidate ?? null,
    best: step.best ?? null,
    bestStart: step.bestStart ?? null,
    result: step.result ?? null,
    partitions: step.partitions ?? null,
  }
  const variables = {
    setup: { table: 'infinity' },
    divisor: { d: focus.d },
    blocks: { blocks: focus.blocks, length: step.length ?? null },
    recurrence: { innerIndex: focus.innerIndex, innerCost: focus.innerCost },
    'offset-start': { residue: focus.offset, pair: [focus.i, focus.j] },
    pair: { pair: [focus.i, focus.j], mismatch: focus.mismatch, changes: focus.changes },
    'offset-end': { changes: focus.changes },
    store: { cost: focus.bestCost, divisorCost: focus.divisorCost },
    rotate: { twoBack: focus.bufferLayers?.twoBack ?? null, oneBack: focus.bufferLayers?.oneBack ?? null },
    dpSetup: { 'dp[0][0]': 0 },
    dpPieces: { pieces: focus.pieces, minStart: focus.minStart, minEnd: focus.minEnd },
    dpEnd: { pieces: focus.pieces, end: focus.end },
    dpSkip: { start: focus.start, previous: 'unknown' },
    dpCandidate: { start: focus.start, previous: focus.previousValue, segment: focus.segmentCost, candidate: focus.candidate },
    dpStore: { end: focus.end, best: focus.best, bestStart: focus.bestStart },
    result: { result: focus.result },
  }[kind] ?? {}
  return { title, reason, action: step.message, variables, focus }
}
