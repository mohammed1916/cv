// Optimal account balancing: net each person's balance, then search for the fewest transfers that
// settle every non-zero balance. Settling one person fully into a partner with the opposite sign
// removes one debt; the search tries every partner and keeps the smallest total.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the transactions. Each one says who paid whom and how much.' },
  { id: 'init', label: 'Empty balances', description: 'Every person starts at a net balance of 0.' },
  { id: 'tally_from', label: 'Payer balance', description: 'The payer owes the amount, so their balance goes down.' },
  { id: 'tally_to', label: 'Payee balance', description: 'The payee is owed the amount, so their balance goes up.' },
  { id: 'debts', label: 'Non-zero debts', description: 'People with a zero balance need no transfer, so only the others go into the search.' },
  { id: 'enter', label: 'Enter dfs(i)', description: 'Settle the person at index i (or the next non-zero one).' },
  { id: 'skip', label: 'Skip settled', description: 'Entries that are already zero are skipped.' },
  { id: 'base', label: 'Nothing left', description: 'Every balance is settled, so this branch needs 0 more transfers.' },
  { id: 'init_best', label: 'Best = infinity', description: 'No partner has been tried yet for this person.' },
  { id: 'pair', label: 'Check partner', description: 'A partner must have the opposite sign for a single transfer to settle this person.' },
  { id: 'settle', label: 'Settle into partner', description: 'Person i pays their whole balance to the partner, leaving i at zero.' },
  { id: 'recurse_best', label: 'Best so far', description: 'One transfer plus the best count for the remaining debts.' },
  { id: 'undo', label: 'Undo', description: 'Restore both balances so the next partner can be tried.' },
  { id: 'return', label: 'Return best', description: 'Return the fewest transfers found from this state.' },
  { id: 'done', label: 'Complete', description: 'Return the fewest transfers for all the transactions.' },
]

// Constraints for this problem were not found in local-reference/leetcode/raw (no statement file for 465),
// so they are UNVERIFIED here. Each transaction needs from != to and a positive amount.
export const MAX_TRANSACTIONS = 8

// Visual limit (not an official constraint): the full search with full-snapshot frames is exponential in
// the number of non-zero balances, so the step-by-step trace covers up to 8 of them. The Python solution has no limit.
export const VISUAL_LIMIT_BALANCES = 8

export function parseInput(text) {
  let transactions
  try {
    transactions = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter transactions as JSON triples, for example [[0,1,10],[2,0,5]].')
  }
  if (!Array.isArray(transactions) || transactions.length < 1) throw new Error('Enter at least one transaction.')
  if (transactions.length > MAX_TRANSACTIONS) throw new Error(`Keep it to ${MAX_TRANSACTIONS} transactions or fewer.`)
  return transactions.map(triple => {
    if (!Array.isArray(triple) || triple.length !== 3 || !triple.every(Number.isInteger)) {
      throw new Error('Each transaction needs three integers: from, to, amount.')
    }
    const [from, to, amount] = triple
    if (from < 0 || to < 0) throw new Error('Person ids must be zero or positive.')
    if (from === to) throw new Error('A person cannot pay themselves.')
    if (amount <= 0) throw new Error('Amounts must be positive.')
    return [from, to, amount]
  })
}

export function buildTrace(transactions) {
  const frames = []
  const balance = new Map()
  let people = []
  const debts = []
  const path = []
  let cursor = null
  let partner = null
  let depth = 0
  let best = null

  const push = fields => frames.push({
    balances: [...balance].map(([person, value]) => ({ person, value })),
    people: [...people],
    debts: [...debts],
    path: path.map(step => ({ ...step })),
    cursor,
    partner,
    depth,
    best,
    result: null,
    ...fields,
    // Frames copy every array above, so later steps never change an earlier frame.
  })

  push({ phase: 'start', activeLine: 1, why: `We do this step and repeat it, settling one non-zero person at a time, until every balance is zero. First we read ${transactions.length} transaction(s) and net each person's balance.`, message: `${transactions.length} transaction(s). First net each person's balance.` })
  push({ phase: 'init', activeLine: 2, why: 'The balance table starts empty, so every person counts as 0 until a transaction changes them.', message: 'Start with an empty balance table.' })

  transactions.forEach(([from, to, amount], index) => {
    balance.set(from, (balance.get(from) ?? 0) - amount)
    push({ phase: 'tally_from', activeLine: 4, why: `Person ${from} pays ${amount}, so their net balance drops by ${amount}. Negative means they owe money.`, message: `Transaction ${index + 1}: person ${from} pays ${amount}, so balance ${balance.get(from)}.` })
    balance.set(to, (balance.get(to) ?? 0) + amount)
    push({ phase: 'tally_to', activeLine: 5, why: `Person ${to} receives ${amount}, so their net balance rises by ${amount}. Positive means they are owed money.`, message: `Person ${to} receives ${amount}, so balance ${balance.get(to)}.` })
  })

  people = [...balance.keys()].filter(person => balance.get(person) !== 0)
  if (people.length > VISUAL_LIMIT_BALANCES) {
    throw new Error(`Visual limit: the step-by-step search covers up to ${VISUAL_LIMIT_BALANCES} non-zero balances. The Python solution has no such limit.`)
  }
  debts.push(...people.map(person => balance.get(person)))
  push({
    phase: 'debts', activeLine: 6,
    why: debts.length === 0 ? 'Every net balance is zero, so the search stops immediately with no transfers.' : 'Only the people with a non-zero net balance need a transfer, so only they enter the search.',
    message: debts.length === 0 ? 'Every balance is zero, so no transfers are needed.' : `Non-zero balances: ${people.map((person, index) => `P${person} ${debts[index] > 0 ? '+' : ''}${debts[index]}`).join(', ')}.`,
  })

  function dfs(start) {
    let index = start
    cursor = index
    push({ phase: 'enter', activeLine: 7, why: `dfs(${start}) looks for the next person who still has a balance, starting at index ${start}.`, message: `dfs(${start}): look for the next unsettled person from index ${start}.` })

    while (index < debts.length && debts[index] === 0) index += 1
    cursor = index
    if (index !== start) {
      push({ phase: 'skip', activeLine: 8, why: `The loop skips entries that are already zero, since they need no transfer. The next unsettled index is ${index}.`, message: `Skip zero entries: next unsettled index is ${index}.` })
    }

    if (index === debts.length) {
      push({ phase: 'base', activeLine: 9, why: 'The loop stops here because every balance is already zero. This branch needs no more transfers, so it returns 0.', message: 'All balances are zero: 0 more transfers needed.' })
      return 0
    }

    let bestHere = Infinity
    const syncBest = () => { best = Number.isFinite(bestHere) ? bestHere : null }
    syncBest()
    push({ phase: 'init_best', activeLine: 10, why: `P${people[index]} has balance ${debts[index]} and must be settled. best starts at infinity, so the first valid partner will set it.`, message: `Settle P${people[index]} (balance ${debts[index]}). Start with best = infinity.` })

    for (let partnerIndex = index + 1; partnerIndex < debts.length; partnerIndex += 1) {
      partner = partnerIndex
      if (debts[index] * debts[partnerIndex] >= 0) {
        syncBest()
        push({ phase: 'pair', activeLine: 12, why: `A single transfer settles P${people[index]} only with a partner of the opposite sign. P${people[partnerIndex]} has the same sign, so this partner is skipped.`, compare: { left: { label: 'Balance product', value: debts[index] * debts[partnerIndex] }, right: { label: 'Zero', value: 0 }, op: '>=', verdict: 'Same sign, so no single transfer works.' }, message: `P${people[partnerIndex]} (${debts[partnerIndex]}) has the same sign: no single transfer.` })
        continue
      }

      const current = debts[index]
      const from = current < 0 ? people[index] : people[partnerIndex]
      const to = current < 0 ? people[partnerIndex] : people[index]
      debts[partnerIndex] += current
      debts[index] = 0
      path.push({ from, to, amount: Math.abs(current) })
      syncBest()
      push({ phase: 'settle', activeLine: 13, why: `Opposite signs, so one transfer can settle P${people[index]}. P${from} pays ${Math.abs(current)} to P${to}, which leaves P${people[index]} at zero.`, compare: { left: { label: 'Balance of P' + people[index], value: current }, right: { label: 'Zero', value: 0 }, op: '<', verdict: 'Opposite signs, so this transfer settles one person.' }, message: `P${from} pays ${Math.abs(current)} to P${to}. P${people[index]} is now 0.` })

      depth += 1
      const remaining = dfs(index + 1)
      depth -= 1

      const candidate = 1 + remaining
      bestHere = Math.min(bestHere, candidate)
      syncBest()
      push({ phase: 'recurse_best', activeLine: 14, why: `The search of the remaining debts from index ${index + 1} returns ${remaining}. This path therefore needs 1 + ${remaining} = ${candidate} transfers.`, message: `1 + ${remaining} = ${candidate}. Best from this step: ${best ?? 'infinity'}.` })

      debts[index] = current
      debts[partnerIndex] -= current
      path.pop()
      syncBest()
      push({ phase: 'undo', activeLine: 15, why: `This partner has been fully explored, so the transfer is undone and both balances are restored. Then the next partner can be tried.`, message: `Undo the transfer: restore P${people[index]} to ${current} and P${people[partnerIndex]} to ${debts[partnerIndex]}.` })
    }

    partner = null
    syncBest()
    push({ phase: 'return', activeLine: 16, why: `The loop stops here because every partner has been tried. The fewest transfers from this state is ${Number.isFinite(bestHere) ? bestHere : 'infinity'}.`, message: `Return ${Number.isFinite(bestHere) ? bestHere : 'infinity'} for this state.` })
    return bestHere
  }

  const result = dfs(0)
  best = null
  push({ phase: 'done', activeLine: 17, result, why: `The top-level search has finished, so the fewest transfers that settle all the debts is ${result}.`, message: `Minimum number of transfers: ${result}.` })
  return { input: transactions, result, frames }
}

export const code = [
  'FUNCTION minTransfers(transactions)',
  '  balance ← empty map (default 0)',
  '  FOR EACH (from, to, amount) IN transactions',
  '    balance[from] ← balance[from] − amount',
  '    balance[to] ← balance[to] + amount',
  '  debts ← non-zero values of balance',
  '  FUNCTION dfs(i)',
  '    WHILE i < length(debts) AND debts[i] = 0 DO i ← i + 1',
  '    IF i = length(debts) THEN RETURN 0',
  '    best ← infinity',
  '    FOR EACH j FROM i + 1 TO length(debts) − 1',
  '      IF debts[i] × debts[j] < 0 THEN',
  '        cur ← debts[i]; debts[j] ← debts[j] + cur; debts[i] ← 0',
  '        best ← MIN(best, 1 + dfs(i + 1))',
  '        restore debts[i] ← cur and debts[j] ← debts[j] − cur',
  '    RETURN best',
  '  RETURN dfs(0)',
]

export const python = `def min_transfers(transactions):
    balance = {}
    for frm, to, amount in transactions:
        balance[frm] = balance.get(frm, 0) - amount
        balance[to] = balance.get(to, 0) + amount
    debts = [v for v in balance.values() if v != 0]
    def dfs(i):
        while i < len(debts) and debts[i] == 0:
            i += 1
        if i == len(debts):
            return 0
        best = float('inf')
        for j in range(i + 1, len(debts)):
            if debts[i] * debts[j] < 0:
                cur = debts[i]
                debts[j] += cur
                debts[i] = 0
                best = min(best, 1 + dfs(i + 1))
                debts[i] = cur
                debts[j] -= cur
        return best
    return dfs(0)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10, 10: 12, 11: 13, 12: 14, 13: 15, 14: 18, 15: 19, 16: 21, 17: 22 }
