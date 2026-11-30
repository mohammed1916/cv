// Design Twitter: per-user tweet lists with global timestamps, a follow set per user, and a
// news feed that merges the candidate tweets of the user and their followees, newest first.

export const phases = [
  { id: 'start', label: 'Start', description: 'Create empty tweet lists, empty follow sets and a clock at 0.' },
  { id: 'post', label: 'Post tweet', description: 'Advance the clock and append (time, tweetId) to the author list.' },
  { id: 'follow', label: 'Follow', description: 'Add the followee to the follower set, unless the two ids are equal.' },
  { id: 'unfollow', label: 'Unfollow', description: 'Remove the followee from the follower set if it is present.' },
  { id: 'gather', label: 'Gather sources', description: 'Collect the user and their followees, then their tweets as candidates.' },
  { id: 'feed', label: 'Feed', description: 'Keep the ten newest candidates, newest first.' },
  { id: 'done', label: 'Complete', description: 'All operations have run.' },
]

const OPS = { postTweet: 2, follow: 2, unfollow: 2, getNewsFeed: 1 }
const VISUAL_MAX_OPS = 20
const MAX_USER = 500
const MAX_TWEET = 10000 // Upper bound not confirmed against local statement text; see report.

// Visual parse format: "postTweet 11 101; follow 11 12; getNewsFeed 11".
export function parseInput(text) {
  const body = String(text ?? '').trim()
  if (body === '') throw new Error('Enter at least one operation, for example postTweet 1 5.')
  const ops = body.split(';').map(part => part.trim()).filter(part => part !== '').map(part => {
    const [name, ...args] = part.split(/\s+/)
    if (!(name in OPS)) throw new Error(`Unknown operation "${name}".`)
    if (args.length !== OPS[name]) throw new Error(`${name} takes ${OPS[name]} argument(s).`)
    const numbers = args.map(token => {
      if (!/^\d+$/.test(token)) throw new Error(`Arguments must be whole numbers; found "${token}".`)
      return Number(token)
    })
    const bound = name === 'postTweet' ? [numbers[0], numbers[1]] : numbers
    bound.forEach((value, index) => {
      if (name === 'postTweet' && index === 1) {
        if (value > MAX_TWEET) throw new Error(`tweetId must be at most ${MAX_TWEET}.`)
      } else if (value < 1 || value > MAX_USER) {
        throw new Error(`User ids must be between 1 and ${MAX_USER}.`)
      }
    })
    return { name, args: numbers }
  })
  if (ops.length > VISUAL_MAX_OPS) throw new Error(`At most ${VISUAL_MAX_OPS} operations can be shown (visual limit).`)
  return ops
}

const FEED_SIZE = 10

export function buildTrace(ops) {
  const frames = []
  const tweets = new Map()   // userId -> [{ time, id }]
  const following = new Map() // userId -> Set
  let clock = 0
  const feeds = []
  const snapshot = () => ({
    tweets: Object.fromEntries([...tweets].map(([user, list]) => [user, list.map(entry => [entry.time, entry.id])])),
    following: Object.fromEntries([...following].map(([user, set]) => [user, [...set].sort((a, b) => a - b)])),
  })
  const push = fields => frames.push({
    why: null,
    compare: null,
    ops: ops.map(op => `${op.name} ${op.args.join(' ')}`),
    opIndex: -1,
    clock,
    candidates: [],
    feed: null,
    ...snapshot(),
    ...fields,
  })

  push({ phase: 'start', activeLine: 4,
    why: `We run the operations one at a time and repeat until the list is used up. Each tweet gets a clock time, and a feed is the ten newest tweets from the user and their followees. There are ${ops.length} operation${ops.length === 1 ? '' : 's'} to run, and nothing has been posted yet.`,
    message: 'Start with empty tweet lists, empty follow sets and clock 0.' })

  ops.forEach((op, opIndex) => {
    const [a, b] = op.args
    if (op.name === 'postTweet') {
      clock += 1
      if (!tweets.has(a)) tweets.set(a, [])
      tweets.get(a).push({ time: clock, id: b })
      push({ phase: 'post', activeLine: 7, opIndex,
        why: `Posting advances the clock to ${clock}. The tweet is stored with that time, so a later tweet always has a larger time.`,
        message: `User ${a} posts tweet ${b} at time ${clock}.` })
    } else if (op.name === 'follow') {
      if (a !== b) {
        if (!following.has(a)) following.set(a, new Set())
        following.get(a).add(b)
        push({ phase: 'follow', activeLine: 9, opIndex,
          why: `The follower and followee differ, so ${a} may follow ${b}. ${b} is added to ${a}'s follow set.`,
          compare: { left: { label: 'Follower', value: a }, right: { label: 'Followee', value: b }, op: '!=', verdict: 'The ids differ, so the follow is stored.' },
          message: `User ${a} follows ${b}.` })
      } else {
        push({ phase: 'follow', activeLine: 9, opIndex,
          why: `The follower and followee are both ${a}, so the follow is ignored. A user cannot follow themselves.`,
          compare: { left: { label: 'Follower', value: a }, right: { label: 'Followee', value: b }, op: '==', verdict: 'The ids match, so nothing is stored.' },
          message: `User ${a} cannot follow self: ignored.` })
      }
    } else if (op.name === 'unfollow') {
      following.get(a)?.delete(b)
      push({ phase: 'unfollow', activeLine: 11, opIndex,
        why: `${a} unfollows ${b}. If ${b} is in ${a}'s follow set it is removed; otherwise nothing changes.`,
        message: `User ${a} unfollows ${b}.` })
    } else {
      const sources = new Set([a, ...(following.get(a) ?? [])])
      const candidates = []
      for (const source of sources) {
        for (const entry of tweets.get(source) ?? []) candidates.push({ time: entry.time, id: entry.id, author: source })
      }
      push({ phase: 'gather', activeLine: 13, opIndex, candidates: candidates.map(c => ({ ...c })),
        why: `The feed for ${a} reads ${a} and everyone ${a} follows. Their ${candidates.length} tweet${candidates.length === 1 ? '' : 's'} become candidates, and only the newest ten will be kept.`,
        message: `Feed for ${a}: sources [${[...sources].sort((x, y) => x - y)}], ${candidates.length} candidate tweets.` })
      candidates.sort((x, y) => y.time - x.time)
      const feed = candidates.slice(0, FEED_SIZE).map(c => c.id)
      feeds.push(feed)
      push({ phase: 'feed', activeLine: 15, opIndex, candidates: candidates.map(c => ({ ...c })), feed,
        why: `Candidates are sorted by time, newest first. The first ${Math.min(FEED_SIZE, candidates.length)} become the feed for ${a}: [${feed.join(', ')}].`,
        compare: { left: { label: 'Candidates', value: candidates.length }, right: { label: 'Feed size', value: FEED_SIZE }, op: candidates.length > FEED_SIZE ? '>' : '<=', verdict: candidates.length > FEED_SIZE ? 'More than ten, so only the newest ten are kept.' : 'Ten or fewer, so every candidate is kept.' },
        message: `Feed for ${a}: [${feed.join(', ')}].` })
    }
  })

  push({ phase: 'done', activeLine: 15, opIndex: ops.length - 1, feed: feeds.at(-1) ?? null,
    why: `The loop stops here because every operation has run. ${feeds.length} feed${feeds.length === 1 ? ' was' : 's were'} returned, and the last one is the answer.`,
    message: `Done. ${feeds.length} feed${feeds.length === 1 ? '' : 's'} returned.` })
  return { input: ops.map(op => ({ name: op.name, args: [...op.args] })), result: feeds, frames }
}

export const code = [
  'CLASS Twitter',
  '  tweets ← empty map: user → list of (time, tweetId)',
  '  following ← empty map: user → set of followees',
  '  clock ← 0',
  'FUNCTION postTweet(userId, tweetId)',
  '  clock ← clock + 1',
  '  APPEND (clock, tweetId) TO tweets[userId]',
  'FUNCTION follow(followerId, followeeId)',
  '  IF followerId ≠ followeeId THEN ADD followeeId TO following[followerId]',
  'FUNCTION unfollow(followerId, followeeId)',
  '  REMOVE followeeId FROM following[followerId]',
  'FUNCTION getNewsFeed(userId)',
  '  sources ← {userId} plus following[userId]',
  '  candidates ← every (time, tweetId) posted by a source',
  '  RETURN the 10 newest tweetIds from candidates',
]

export const python = `class Twitter:
    def __init__(self):
        self.tweets = {}
        self.following = {}
        self.clock = 0

    def postTweet(self, userId, tweetId):
        self.clock += 1
        self.tweets.setdefault(userId, []).append((self.clock, tweetId))

    def follow(self, followerId, followeeId):
        if followerId != followeeId:
            self.following.setdefault(followerId, set()).add(followeeId)

    def unfollow(self, followerId, followeeId):
        self.following.get(followerId, set()).discard(followeeId)

    def getNewsFeed(self, userId):
        sources = {userId} | self.following.get(userId, set())
        candidates = [(t, tid) for s in sources for (t, tid) in self.tweets.get(s, [])]
        candidates.sort(reverse=True)
        return [tid for _, tid in candidates[:10]]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 12, 11: 13, 12: 14, 13: 15, 14: 16, 15: 18 }
