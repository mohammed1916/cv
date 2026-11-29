// Union-Find over email addresses. Emails in the same account are joined; each final set is one person.
export const phases = [
  { id: 'init', label: 'Start', description: 'Every distinct email starts as its own set, owned by the name on the first account that lists it.' },
  { id: 'pair', label: 'Pair', description: 'Take the next email of an account and compare its set with the first email of that account.' },
  { id: 'union', label: 'Union', description: 'The two emails are in different sets, so attach one root under the other.' },
  { id: 'same', label: 'Already joined', description: 'The emails already share a root, so there is nothing to change.' },
  { id: 'collect', label: 'Collect group', description: 'Add the email to the list of its root. Each final group is one merged account.' },
  { id: 'done', label: 'Return', description: 'Output each group as its owner name followed by its emails in sorted order.' },
]

// Official constraints: 1 <= accounts.length <= 1000; 2 <= accounts[i].length <= 10; names use English letters;
// each email is 1 to 30 characters. The email check here is simplified to one "@" with text on both sides.
// Visual limit (labelled): the trace shows at most 60 distinct emails so every snapshot stays readable.
export const VISUAL_EMAIL_LIMIT = 60

export function parseInput(text) {
  let accounts
  try {
    accounts = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('accounts must be a JSON array such as [["Ann","a@x.io","a2@x.io"]].')
  }
  if (!Array.isArray(accounts) || accounts.length < 1 || accounts.length > 1000) throw new Error('accounts must have between 1 and 1000 entries.')
  accounts.forEach((account, index) => {
    if (!Array.isArray(account) || account.length < 2 || account.length > 10) throw new Error(`Account ${index} must list a name and 1 to 9 emails.`)
    if (!/^[A-Za-z]+$/.test(account[0])) throw new Error(`Account ${index} name must use English letters only.`)
    account.slice(1).forEach(email => {
      if (typeof email !== 'string' || email.length < 1 || email.length > 30) throw new Error(`Account ${index} has an email that is not 1 to 30 characters.`)
      if (!/^[^@\s]+@[^@\s]+$/.test(email)) throw new Error(`"${email}" is not an email in the simplified check (one @ with text on both sides).`)
    })
  })
  const distinct = new Set(accounts.flatMap(account => account.slice(1)))
  if (distinct.size > VISUAL_EMAIL_LIMIT) throw new Error(`This visual traces at most ${VISUAL_EMAIL_LIMIT} distinct emails (visual limit; the problem allows more).`)
  return accounts
}

export function buildTrace(accounts) {
  const emails = []
  const indexOf = new Map()
  const owner = []
  for (const [name, ...list] of accounts) {
    for (const email of list) {
      if (!indexOf.has(email)) {
        indexOf.set(email, emails.length)
        emails.push(email)
        owner.push(name)
      }
    }
  }
  const parent = emails.map((_, i) => i)
  const find = i => { while (parent[i] !== i) i = parent[i]; return i }
  const frames = []
  const groupsOf = () => {
    const members = new Map()
    emails.forEach((email, i) => {
      const root = find(i)
      if (!members.has(root)) members.set(root, [])
      members.get(root).push(email)
    })
    return [...members.values()].map(list => [...list])
  }
  const snap = fields => frames.push({
    emails: [...emails], parent: [...parent], owner: [...owner], groups: [], pair: null, highlighted: [], ...fields,
  })

  snap({ why: 'Each email starts alone, so every set is its own group before any account is read.', phase: 'init', activeLine: 2, message: `There are ${emails.length} distinct emails, and each starts in its own set.` })

  for (const [, first, ...rest] of accounts) {
    for (const email of rest) {
      const a = indexOf.get(first)
      const b = indexOf.get(email)
      const ra = find(a)
      const rb = find(b)
      snap({ why: 'Emails from one account must end in one set, so check whether their roots already match.', phase: 'pair', activeLine: 4, pair: [first, email], highlighted: [first, email], compare: { left: { label: `Root of ${first}`, value: emails[ra] }, right: { label: `Root of ${email}`, value: emails[rb] }, op: ra !== rb ? '≠' : '=', verdict: ra !== rb ? 'Different sets, so join them.' : 'Same set, so nothing to do.' },
        message: `Compare ${first} with ${email}. Their set roots are ${emails[ra]} and ${emails[rb]}.` })
      if (ra !== rb) {
        parent[rb] = ra
        snap({ why: 'Attaching one root under the other joins the two sets into one group.', phase: 'union', activeLine: 5, pair: [first, email], highlighted: [first, email],
          message: `The two sets are different, so attach the set of ${email} under ${emails[ra]}.` })
      } else {
        snap({ why: 'The emails already share a root, so joining them again would change nothing.', phase: 'same', activeLine: 5, pair: [first, email], highlighted: [first, email],
          message: `${first} and ${email} are already in one set, so nothing changes.` })
      }
    }
  }

  const groups = groupsOf()
  const result = groups.map(list => [owner[find(indexOf.get(list[0]))], ...[...list].sort()])
  // collect: add each email to its root's list, in first-seen order.
  const collected = new Map()
  emails.forEach((email, i) => {
    const root = emails[find(i)]
    if (!collected.has(root)) collected.set(root, [])
    collected.get(root).push(email)
    snap({ why: 'Each email joins the list of its final root, so every group is gathered.', phase: 'collect', activeLine: 6, pair: null, highlighted: [email],
      groups: [...collected.values()].map(list => [...list]),
      message: `${email} belongs to the group whose root is ${root}.` })
  })
  snap({ why: 'All emails are gathered into groups, so each group can be output with its owner.', phase: 'done', activeLine: 7, pair: null, highlighted: [], groups: groupsOf(),
    message: `${result.length} merged account${result.length === 1 ? '' : 's'}.` })
  return { input: accounts, result, frames }
}

export const code = [
  'FUNCTION accountsMerge(accounts)',
  '  FOR each email in each account: parent[email] ← email, owner[email] ← first name seen',
  '  FOR each account: first ← its first email',
  '    FOR each other email in the account:',
  '      IF find(first) ≠ find(email) THEN parent[find(email)] ← find(first)',
  '  FOR each email (first-seen order): groups[find(email)] ← append email',
  '  RETURN [owner[root], sorted emails] for each group',
]

export const python = `def accounts_merge(accounts):
    parent = {}
    owner = {}
    for account in accounts:
        name = account[0]
        for email in account[1:]:
            if email not in parent:
                parent[email] = email
                owner[email] = name
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for account in accounts:
        first = account[1]
        for email in account[2:]:
            ra, rb = find(first), find(email)
            if ra != rb:
                parent[rb] = ra
    groups = {}
    for email in parent:
        groups.setdefault(find(email), []).append(email)
    return [[owner[root], *sorted(emails)] for root, emails in groups.items()]`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 4, 3: 15, 4: 17, 5: 19, 6: 22, 7: 24 }
