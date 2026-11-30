// Combine two tables with a LEFT JOIN on personId. Every person appears at least once: each matching
// address gives one output row, and a person with no address gives one row with null city and state.
// Teaching inputs are JSON objects { person: [...], address: [...] }. Table keys (personId, addressId
// unique) are an assumption of this input format; the official schema bounds were not checked here.

export const phases = [
  { id: 'init', label: 'Load tables', description: 'Start with an empty result and read the Person rows in order.' },
  { id: 'person', label: 'Next person', description: 'Find every Address row whose personId matches this person.' },
  { id: 'match', label: 'Matched address', description: 'Emit one joined row for each matching address.' },
  { id: 'unmatched', label: 'No address', description: 'Keep the person with null city and state, as a LEFT JOIN does.' },
  { id: 'done', label: 'Result', description: 'The result has every person, joined to each matching address.' },
]

export function parseInput(text) {
  let tables
  try {
    tables = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with person and address arrays.')
  }
  if (!tables || typeof tables !== 'object' || !Array.isArray(tables.person) || !Array.isArray(tables.address)) {
    throw new Error('Enter a JSON object with person and address arrays.')
  }
  const personIds = new Set()
  tables.person.forEach((row, index) => {
    if (!Number.isInteger(row?.personId)) throw new Error(`person row ${index} needs an integer personId.`)
    if (personIds.has(row.personId)) throw new Error(`personId ${row.personId} appears twice in person.`)
    personIds.add(row.personId)
    if (typeof row.firstName !== 'string' || typeof row.lastName !== 'string') throw new Error(`person row ${index} needs firstName and lastName text.`)
  })
  const addressIds = new Set()
  tables.address.forEach((row, index) => {
    if (!Number.isInteger(row?.addressId) || !Number.isInteger(row?.personId)) throw new Error(`address row ${index} needs integer addressId and personId.`)
    if (addressIds.has(row.addressId)) throw new Error(`addressId ${row.addressId} appears twice in address.`)
    addressIds.add(row.addressId)
    if (typeof row.city !== 'string' || typeof row.state !== 'string') throw new Error(`address row ${index} needs city and state text.`)
  })
  return { person: tables.person, address: tables.address }
}

// Pure function of the parsed tables. Each frame copies the rows it needs.
export function buildTrace({ person, address }) {
  const frames = []
  const result = []
  const emitted = () => result.map(row => [...row])
  frames.push({ phase: 'init', activeLine: 2, why: `We take each person in turn and repeat: find that person's addresses, then emit rows, until every person has been read. Here the result is empty, and ${person.length} people and ${address.length} addresses are waiting to be joined.`, compare: null, personIndex: null, personId: null, matches: [], emitted: [],
    message: `Start with an empty result. ${person.length} people and ${address.length} addresses.` })

  person.forEach((p, personIndex) => {
    const matches = address.filter(a => a.personId === p.personId).map(a => a.addressId)
    frames.push({ phase: 'person', activeLine: 4, why: `Person ${p.firstName} ${p.lastName} has personId ${p.personId}. Their address rows are the ones whose personId equals ${p.personId}, and the count of those decides the next branch.`,
      compare: { left: { label: 'Matching addresses', value: matches.length }, right: { label: 'Empty check', value: 0 }, op: matches.length === 0 ? '=' : '>', verdict: matches.length === 0 ? 'No matches, so this person takes the NULL branch.' : 'Matches exist, so each one becomes an output row.' },
      personIndex, personId: p.personId, matches: [...matches], emitted: emitted(),
      message: `${p.firstName} ${p.lastName} (personId ${p.personId}): ${matches.length === 0 ? 'no address matches' : `${matches.length} matching address${matches.length === 1 ? '' : 'es'}`}.` })
    if (matches.length === 0) {
      result.push([p.firstName, p.lastName, null, null])
      frames.push({ phase: 'unmatched', activeLine: 6, why: `${p.firstName} has no address rows, so the LEFT JOIN keeps this person and fills city and state with NULL. The row is (${p.firstName}, ${p.lastName}, NULL, NULL).`, compare: null, personIndex, personId: p.personId, matches: [], emitted: emitted(),
        message: `No match: emit ${p.firstName} with null city and state.` })
      return
    }
    for (const a of address) {
      if (a.personId !== p.personId) continue
      result.push([p.firstName, p.lastName, a.city, a.state])
      frames.push({ phase: 'match', activeLine: 9, why: `Address ${a.addressId} belongs to personId ${a.personId}, which equals ${p.firstName}'s personId, so it joins. It produces the row (${p.firstName}, ${p.lastName}, ${a.city}, ${a.state}).`,
        compare: { left: { label: 'address.personId', value: a.personId }, right: { label: 'person.personId', value: p.personId }, op: '=', verdict: 'Equal, so this address joins to this person.' },
        personIndex, personId: p.personId, matches: [...matches], emitted: emitted(), addressId: a.addressId,
        message: `Join addressId ${a.addressId}: emit ${p.firstName} with ${a.city}, ${a.state}.` })
    }
  })

  frames.push({ phase: 'done', activeLine: 10, why: `The loop stops here because every one of the ${person.length} people has been read. Every person and every match has been emitted, so the result of ${result.length} rows is complete.`, compare: null, personIndex: null, personId: null, matches: [], emitted: emitted(),
    message: `Done: ${result.length} rows, one per person-address pair, plus one row for each person without an address.` })
  return { input: { person, address }, result: emitted(), frames }
}

export const code = [
  'FUNCTION combineTwoTables(person, address)',
  '  result ← empty list',
  '  FOR EACH p IN person',
  '    matches ← addresses WHERE address.personId = p.personId',
  '    IF matches is empty THEN',
  '      APPEND (p.firstName, p.lastName, NULL, NULL) TO result',
  '    ELSE',
  '      FOR EACH a IN matches',
  '        APPEND (p.firstName, p.lastName, a.city, a.state) TO result',
  '  RETURN result',
]

export const python = `def combine_two_tables(person, address):
    result = []
    for p in person:
        matches = [a for a in address if a['personId'] == p['personId']]
        if not matches:
            result.append((p['firstName'], p['lastName'], None, None))
        else:
            for a in matches:
                result.append((p['firstName'], p['lastName'], a['city'], a['state']))
    return result
# Equivalent SQL for the same result:
# SELECT p.firstName, p.lastName, a.city, a.state
# FROM Person AS p LEFT JOIN Address AS a ON p.personId = a.personId`

// Python line numbers match the pseudocode one-for-one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 }
