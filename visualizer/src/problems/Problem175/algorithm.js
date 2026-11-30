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
  frames.push({ phase: 'init', activeLine: 2, why: "The result starts empty, and every person row will be carried into it.", compare: null, personIndex: null, personId: null, matches: [], emitted: [],
    message: `Start with an empty result. ${person.length} people and ${address.length} addresses.` })

  person.forEach((p, personIndex) => {
    const matches = address.filter(a => a.personId === p.personId).map(a => a.addressId)
    frames.push({ phase: 'person', activeLine: 4, why: "Each person is matched against the address rows, so the matching ones can be found.", compare: null, personIndex, personId: p.personId, matches: [...matches], emitted: emitted(),
      message: `${p.firstName} ${p.lastName} (personId ${p.personId}): ${matches.length === 0 ? 'no address matches' : `${matches.length} matching address${matches.length === 1 ? '' : 'es'}`}.` })
    if (matches.length === 0) {
      result.push([p.firstName, p.lastName, null, null])
      frames.push({ phase: 'unmatched', activeLine: 6, why: "A LEFT JOIN keeps people with no address, so this person still gets a row with blanks.", compare: null, personIndex, personId: p.personId, matches: [], emitted: emitted(),
        message: `No match: emit ${p.firstName} with null city and state.` })
      return
    }
    for (const a of address) {
      if (a.personId !== p.personId) continue
      result.push([p.firstName, p.lastName, a.city, a.state])
      frames.push({ phase: 'match', activeLine: 9, why: "Each matching address produces its own output row for this person.", compare: null, personIndex, personId: p.personId, matches: [...matches], emitted: emitted(), addressId: a.addressId,
        message: `Join addressId ${a.addressId}: emit ${p.firstName} with ${a.city}, ${a.state}.` })
    }
  })

  frames.push({ phase: 'done', activeLine: 10, why: "Every person and every match has been emitted, so the result is complete.", compare: null, personIndex: null, personId: null, matches: [], emitted: emitted(),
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
