export function parseInput(text) {
  const p = JSON.parse(text)
  if (!p || typeof p !== 'object' || !Array.isArray(p.hand) || !Number.isInteger(p.groupSize)) throw new Error('Enter JSON like {"hand":[1,2,3,6,2,3,4,7,8],"groupSize":3}.')
  const { hand, groupSize } = p
  if (hand.length < 1 || hand.length > 60 || hand.some(v => !Number.isInteger(v) || v < 0 || v > 1000)) throw new Error('hand must have 1-60 integers between 0 and 1000 (visualization cap: 60 cards).')
  if (groupSize < 1 || groupSize > hand.length) throw new Error('groupSize must be an integer from 1 to the hand length.')
  return { hand, groupSize }
}
export function buildTrace({ hand, groupSize }) {
  const keys = [...new Set(hand)].sort((a, b) => a - b)
  const count = new Map()
  for (const c of hand) count.set(c, (count.get(c) || 0) + 1)
  const snap = () => keys.map(k => count.get(k))
  const frames = []
  const push = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, counts: snap(), card: null, k: null, run: 0, ...extra })
  if (hand.length % groupSize) {
    push('start', 2, `${hand.length} cards cannot be split into groups of ${groupSize} (remainder ${hand.length % groupSize}): return False.`, { pythonLine: 4,
      why: `We do this step and repeat it, taking the smallest remaining card each time, until every card sits in a straight or one straight cannot be finished. The first check is the length: ${hand.length} cards in groups of ${groupSize} leaves a remainder of ${hand.length % groupSize}.`,
      compare: { left: { label: 'Remainder', value: hand.length % groupSize }, right: { label: 'Needed', value: 0 }, op: '!=', verdict: 'Whole groups are impossible, so the answer is False.' } })
    push('done', 2, 'Result: False.', { pythonLine: 5,
      why: `The loop stops here before it starts because the cards cannot be split into whole groups of ${groupSize}.` })
    return { input: { hand, groupSize }, keys, result: false, frames }
  }
  push('start', 3, `${hand.length} cards split evenly into ${hand.length / groupSize} groups of ${groupSize}. Count each distinct card.`, { pythonLine: 6,
    why: `We do this step and repeat it, taking the smallest remaining card each time, until every card sits in a straight or one straight cannot be finished. The length check passes: ${hand.length} cards make ${hand.length / groupSize} groups of ${groupSize}. Next we count the copies of each distinct card.` })
  for (const card of keys) {
    const c = count.get(card)
    if (c === 0) { push('skip', 6, `Card ${card} has no copies left (they were used by earlier groups): move on.`, { card, pythonLine: 9,
      why: `Card ${card} has 0 copies left because earlier straights used them all. Nothing starts with it, so we move on to the next card.`,
      compare: { left: { label: `Copies of ${card}`, value: c }, right: { label: 'Copies needed', value: 0 }, op: '===', verdict: 'Nothing left to start a straight, so skip.' } }); continue }
    push('run', 7, `The smallest remaining card is ${card} with ${c} cop${c === 1 ? 'y' : 'ies'}. Each must start a straight ${card}..${card + groupSize - 1}, so build ${c} such group${c === 1 ? '' : 's'} at once.`, { pythonLine: 10, card, run: c,
      why: `The smallest card still left is ${card}, so it must begin a straight. There ${c === 1 ? 'is' : 'are'} ${c} cop${c === 1 ? 'y' : 'ies'}, so ${c} straight${c === 1 ? '' : 's'} ${card}..${card + groupSize - 1} must start here together.`,
      compare: { left: { label: `Copies of ${card}`, value: c }, right: { label: 'Copies needed', value: 1 }, op: '>', verdict: 'At least one copy, so a straight must start here.' } })
    for (let k = card; k < card + groupSize; k++) {
      const have = count.get(k) || 0
      if (have < c) {
        push('fail', 8, `Need ${c} copies of ${k} but only ${have} remain: this straight cannot be completed. Return False.`, { pythonLine: 12, card, k, run: c,
          why: `The loop stops here because card ${k} is short: the straights need ${c} copies but only ${have} remain. A straight cannot be finished, so the answer is False.`,
          compare: { left: { label: `Copies of ${k}`, value: have }, right: { label: 'Copies needed', value: c }, op: '<', verdict: 'Too few, so the hand cannot be split.' } })
        push('done', 8, 'Result: False.', { pythonLine: 12, card, k,
          why: `The loop stops here, with no backtrack: the greedy straights fail at card ${k}, so the result is False.` })
        return { input: { hand, groupSize }, keys, result: false, frames }
      }
      count.set(k, have - c)
      push('take', 9, `Take ${c} cop${c === 1 ? 'y' : 'ies'} of ${k}; ${have - c} left.`, { pythonLine: 13, card, k, run: c,
        why: `Card ${k} is needed once for each of the ${c} straights. ${have} cop${have === 1 ? 'y is' : 'ies are'} available, which is enough, so ${c} are taken and ${have - c} remain.`,
        compare: { left: { label: `Copies of ${k}`, value: have }, right: { label: 'Copies needed', value: c }, op: '>=', verdict: 'Enough copies, so take them.' } })
    }
  }
  push('done', 10, 'Every card was consumed by complete straights: return True.', { pythonLine: 14,
    why: `The loop stops here because every distinct card has been used up by complete straights. The hand can be split, so the result is True.` })
  return { input: { hand, groupSize }, keys, result: true, frames }
}
export const code = `function isNStraightHand(hand, groupSize)
  if the length of hand is not divisible by groupSize then return false
  count how many copies of each card there are
  for each distinct card in increasing order
    set c to the copies of card still remaining
    if c > 0 then
      for k from card to card + groupSize - 1
        if count[k] < c then return false
        subtract c from count[k]
  return true`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `from collections import Counter

def is_n_straight_hand(hand, groupSize):
    if len(hand) % groupSize:
        return False
    count = Counter(hand)
    for card in sorted(count):
        c = count[card]
        if c > 0:
            for k in range(card, card + groupSize):
                if count[k] < c:
                    return False
                count[k] -= c
    return True
`
