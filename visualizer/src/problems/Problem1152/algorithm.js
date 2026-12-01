const NAME = /^[a-z]+$/

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Array.isArray(input.visits) || input.visits.length < 3 || input.visits.length > 30) throw new Error('Use an object with visits, 3 to 30 entries.')
  for (const v of input.visits) {
    if (!Array.isArray(v) || v.length !== 3 || typeof v[0] !== 'string' || !NAME.test(v[0]) || !Number.isInteger(v[1]) || typeof v[2] !== 'string' || !NAME.test(v[2])) {
      throw new Error('Each visit is [user, time, site] with lowercase names and an integer time.')
    }
  }
  return input
}

export function buildTrace({ visits }) {
  const sorted = visits.map((v, i) => ({ user: v[0], time: v[1], site: v[2], i })).sort((a, b) => a.time - b.time || a.i - b.i)
  const byUser = new Map()
  for (const v of sorted) {
    if (!byUser.has(v.user)) byUser.set(v.user, [])
    byUser.get(v.user).push(v.site)
  }
  const counts = new Map()
  const state = () => [...counts].map(([key, c]) => `${key.split(',').join(' then ')}: ${c} user${c === 1 ? '' : 's'}`)
  const rows = () => [...counts].map(([key, c]) => ({ pattern: key.split(',').join(' -> '), users: c }))
  const timelines = [...byUser].map(([user, sites]) => ({ user, sites }))
  const frames = [{ phase: 'sort', pythonLine: PL('visits.sort'), activeLine: L('const sorted'), state: [], rows: [], timelines, user: null, why: 'Each user\'s pattern must be read in visiting order, so every visit is sorted by time first. Ties keep their input order.', compare: null, message: 'Order every visit by time.' }]
  for (const [user, sites] of byUser) {
    const seen = new Set()
    for (let i = 0; i < sites.length; i++) for (let j = i + 1; j < sites.length; j++) for (let k = j + 1; k < sites.length; k++) {
      seen.add([sites[i], sites[j], sites[k]].join(','))
    }
    for (const key of seen) counts.set(key, (counts.get(key) || 0) + 1)
    frames.push({ phase: 'user', pythonLine: PL('for user, sites'), activeLine: L('counts.set(pattern'), state: state(), rows: rows(), timelines, user,
      why: `${user} visited ${sites.length} sites in order. Each distinct three-site pattern is counted once for ${user}, even if it appears more than once in ${user}'s history.`,
      compare: null, message: `${user} has ${seen.size} distinct pattern${seen.size === 1 ? '' : 's'}.` })
  }
  frames.push({ phase: 'user', pythonLine: PL('for user, sites'), activeLine: L('counts.set(pattern'), state: state(), rows: rows(), timelines, user: null,
    why: `The loop stops here because every user has been counted. No more patterns are added to the tally, so the totals are final.`,
    compare: null, message: 'All users are counted.' })
  let best = null
  for (const [key, c] of counts) if (!best || c > best.c || (c === best.c && key < best.key)) best = { key, c }
  if (!best) throw new Error('No user visited three sites, so there is no pattern.')
  frames.push({ phase: 'done', pythonLine: PL('return list(best)'), activeLine: L('return best.pattern'), state: [...state(), `best: ${best.key}`], rows: rows(), timelines, user: null,
    why: `The winning pattern is the one with the most users. ${best.c} user${best.c === 1 ? '' : 's'} share it, and ties go to the alphabetically earlier pattern.`,
    compare: { left: { label: 'Users sharing it', value: best.c }, right: { label: 'Users in total', value: byUser.size }, op: '<=', verdict: `${best.key.split(',').join(' then ')} is shared by the most users.` },
    message: `${best.key.split(',').join(' then ')} is shared by the most users.` })
  return { input: { visits }, result: best.key.split(','), frames }
}

export const code = `function mostVisitedPattern(visits) {
  const sorted = [...visits].sort((a, b) => a[1] - b[1])
  const sitesByUser = new Map()
  for (const [user, , site] of sorted) {
    if (!sitesByUser.has(user)) sitesByUser.set(user, [])
    sitesByUser.get(user).push(site)
  }
  const counts = new Map()
  for (const sites of sitesByUser.values()) {
    const seen = new Set()
    for (let i = 0; i < sites.length; i++)
      for (let j = i + 1; j < sites.length; j++)
        for (let k = j + 1; k < sites.length; k++) seen.add([sites[i], sites[j], sites[k]].join(','))
    for (const pattern of seen) counts.set(pattern, (counts.get(pattern) ?? 0) + 1)
  }
  let best = null
  for (const [pattern, c] of counts) if (!best || c > best.c || (c === best.c && pattern < best.pattern)) best = { pattern, c }
  return best.pattern.split(',')
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def most_visited_pattern(visits):
    visits.sort(key=lambda v: v[1])
    sites_by_user = {}
    for user, _time, site in visits:
        sites_by_user.setdefault(user, []).append(site)
    counts = {}
    for user, sites in sites_by_user.items():
        seen = set()
        for i in range(len(sites)):
            for j in range(i + 1, len(sites)):
                for k in range(j + 1, len(sites)):
                    seen.add((sites[i], sites[j], sites[k]))
        for pattern in seen:
            counts[pattern] = counts.get(pattern, 0) + 1
    best = min(counts, key=lambda p: (-counts[p], p))
    return list(best)
`
const PL = s => python.split('\n').findIndex(l => l.includes(s)) + 1
const L = s => code.findIndex(c => c.text.includes(s)) + 1
