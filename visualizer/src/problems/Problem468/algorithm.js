// Validate IP Address: decide between IPv4, IPv6 and Neither by checking the separator, the group count,
// and each group's format.
// Input text: the query string (queryIP).
// Verified against local-reference raw text: queryIP uses only English letters, digits, '.' and ':'.
// UNVERIFIED (remembered rules, not checked against the local raw statement): IPv4 is four decimal
// groups of 1 to 3 digits, each 0 to 255 with no leading zero; IPv6 is eight groups of 1 to 4 hexadecimal
// digits with no "::" shortcut; the three result strings are "IPv4", "IPv6" and "Neither".

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the query string.' },
  { id: 'family', label: 'Pick family', description: 'A dot points to IPv4, a colon points to IPv6, and neither means the answer is Neither.' },
  { id: 'split', label: 'Split groups', description: 'Split on the separator for the chosen family.' },
  { id: 'count', label: 'Count groups', description: 'IPv4 needs exactly four groups, IPv6 needs exactly eight.' },
  { id: 'group', label: 'Check group', description: 'Check one group: digit range for IPv4, hexadecimal length for IPv6.' },
  { id: 'verdict', label: 'Verdict', description: 'Return the family name, or Neither if any check failed.' },
]

const ALLOWED = /^[A-Za-z0-9.:]*$/

export function parseInput(text) {
  const queryIP = String(text ?? '').trim()
  if (!ALLOWED.test(queryIP)) throw new Error("queryIP may use only English letters, digits, '.' and ':'.")
  return queryIP
}

function ipv4GroupProblem(group) {
  if (!/^[0-9]{1,3}$/.test(group)) return 'needs 1 to 3 decimal digits'
  if (group.length > 1 && group[0] === '0') return 'has a leading zero'
  if (Number(group) > 255) return 'is above 255'
  return null
}

function ipv6GroupProblem(group) {
  if (!/^[0-9a-fA-F]{1,4}$/.test(group)) return 'needs 1 to 4 hexadecimal digits'
  return null
}

export function buildTrace(queryIP) {
  const frames = []
  const snapshot = fields => ({ ...fields, queryIP, groups: fields.groups ?? [], family: fields.family ?? null })
  const finish = (result, line, message, extra = {}) => {
    frames.push(snapshot({ phase: 'verdict', activeLine: line, result, message,
      why: `The check stops here, so no later rule is needed. ${message} The answer is ${result}.`,
      compare: null, ...extra }))
    return { input: queryIP, result, frames }
  }

  frames.push(snapshot({ phase: 'start', activeLine: 1,
    why: 'We do this step and repeat it until one query has been checked against every IP rule. First, read the whole query and look at its separator.',
    compare: null, message: `Read "${queryIP}".` }))

  if (queryIP.includes('.')) {
    frames.push(snapshot({ phase: 'family', activeLine: 2, family: 'IPv4',
      why: "A dot is present, and only IPv4 uses dots, so the query must be judged as IPv4.", compare: null, message: "It contains '.', so test IPv4." }))
    const groups = queryIP.split('.')
    frames.push(snapshot({ phase: 'split', activeLine: 3, family: 'IPv4', groups,
      why: `Splitting on every dot gives ${groups.length} groups. An IPv4 address must have exactly 4.`,
      compare: { left: { label: 'Groups found', value: groups.length }, right: { label: 'Required', value: 4 }, op: groups.length === 4 ? '=' : '≠', verdict: groups.length === 4 ? 'The count is right, so each group is checked next.' : 'The count is wrong, so this is Neither.' },
      message: `Split on '.': ${groups.length} groups.` }))
    if (groups.length !== 4) {
      return finish('Neither', 4, `IPv4 needs 4 groups, found ${groups.length}.`, { family: 'IPv4', groups })
    }
    for (let index = 0; index < groups.length; index++) {
      const problem = ipv4GroupProblem(groups[index])
      frames.push(snapshot({ phase: 'group', activeLine: 6, family: 'IPv4', groups, groupIndex: index,
        groupOk: problem === null,
        why: `Group ${index} is "${groups[index]}". An IPv4 group needs 1 to 3 digits with no leading zero and a value of at most 255. ${problem === null ? 'This group passes, so the next one is checked.' : 'This group fails, so the address is Neither.'}`,
        compare: { left: { label: 'Group length', value: groups[index].length }, right: { label: 'Max digits', value: 3 }, op: groups[index].length <= 3 ? '≤' : '>', verdict: problem === null ? 'Within the digit limit, and the value is in range.' : `Failed: group ${problem}.` }, message: problem === null
          ? `Group ${index} "${groups[index]}" is a valid IPv4 part.`
          : `Group ${index} "${groups[index]}" ${problem}.` }))
      if (problem !== null) return finish('Neither', 6, `Group ${index} ${problem}.`, { family: 'IPv4', groups, groupIndex: index, groupOk: false })
    }
    return finish('IPv4', 7, 'All four groups are valid: IPv4.', { family: 'IPv4', groups })
  }

  if (queryIP.includes(':')) {
    frames.push(snapshot({ phase: 'family', activeLine: 8, family: 'IPv6',
      why: "A colon is present, and only IPv6 uses colons, so the query must be judged as IPv6.", compare: null, message: "It contains ':', so test IPv6." }))
    const groups = queryIP.split(':')
    frames.push(snapshot({ phase: 'split', activeLine: 9, family: 'IPv6', groups,
      why: `Splitting on every colon gives ${groups.length} groups. An IPv6 address must have exactly 8.`,
      compare: { left: { label: 'Groups found', value: groups.length }, right: { label: 'Required', value: 8 }, op: groups.length === 8 ? '=' : '≠', verdict: groups.length === 8 ? 'The count is right, so each group is checked next.' : 'The count is wrong, so this is Neither.' },
      message: `Split on ':': ${groups.length} groups.` }))
    if (groups.length !== 8) {
      return finish('Neither', 10, `IPv6 needs 8 groups, found ${groups.length}.`, { family: 'IPv6', groups })
    }
    for (let index = 0; index < groups.length; index++) {
      const problem = ipv6GroupProblem(groups[index])
      frames.push(snapshot({ phase: 'group', activeLine: 12, family: 'IPv6', groups, groupIndex: index,
        groupOk: problem === null,
        why: `Group ${index} is "${groups[index]}". An IPv6 group needs 1 to 4 hexadecimal digits. ${problem === null ? 'This group passes, so the next one is checked.' : 'This group fails, so the address is Neither.'}`,
        compare: { left: { label: 'Group length', value: groups[index].length }, right: { label: 'Max hex digits', value: 4 }, op: groups[index].length <= 4 ? '≤' : '>', verdict: problem === null ? 'Within the hex digit limit.' : `Failed: group ${problem}.` }, message: problem === null
          ? `Group ${index} "${groups[index]}" is a valid IPv6 part.`
          : `Group ${index} "${groups[index]}" ${problem}.` }))
      if (problem !== null) return finish('Neither', 12, `Group ${index} ${problem}.`, { family: 'IPv6', groups, groupIndex: index, groupOk: false })
    }
    return finish('IPv6', 13, 'All eight groups are valid: IPv6.', { family: 'IPv6', groups })
  }

  frames.push(snapshot({ phase: 'family', activeLine: 14, family: null,
    why: 'Neither a dot nor a colon appears, so neither family can apply. The check stops here with Neither.', compare: null,
    message: 'No dot and no colon: Neither.' }))
  return finish('Neither', 14, 'Neither IPv4 nor IPv6.', { family: null })
}

export const code = [
  'FUNCTION validateIP(queryIP)',
  "  IF queryIP contains '.' THEN",
  "    groups ← split queryIP on '.'",
  '    IF length(groups) ≠ 4 THEN RETURN "Neither"',
  '    FOR EACH g IN groups',
  '      IF g is not 1-3 digits, has a leading zero, or exceeds 255 THEN RETURN "Neither"',
  '    RETURN "IPv4"',
  "  ELSE IF queryIP contains ':' THEN",
  "    groups ← split queryIP on ':'",
  '    IF length(groups) ≠ 8 THEN RETURN "Neither"',
  '    FOR EACH g IN groups',
  '      IF g is not 1-4 hexadecimal digits THEN RETURN "Neither"',
  '    RETURN "IPv6"',
  '  RETURN "Neither"',
]

export const python = `def validate_ip(query_ip):
    if '.' in query_ip:
        groups = query_ip.split('.')
        if len(groups) != 4:
            return 'Neither'
        for g in groups:
            if not (1 <= len(g) <= 3 and g.isdigit() and g.isascii()):
                return 'Neither'
            if len(g) > 1 and g[0] == '0':
                return 'Neither'
            if int(g) > 255:
                return 'Neither'
        return 'IPv4'
    if ':' in query_ip:
        groups = query_ip.split(':')
        if len(groups) != 8:
            return 'Neither'
        for g in groups:
            if not (1 <= len(g) <= 4 and all(c in '0123456789abcdefABCDEF' for c in g)):
                return 'Neither'
        return 'IPv6'
    return 'Neither'`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 13, 8: 14, 9: 15, 10: 16, 11: 18, 12: 19, 13: 21, 14: 22 }
