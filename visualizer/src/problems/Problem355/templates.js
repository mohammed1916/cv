// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the design-with-merge method: store each user's events in arrival order,
// then answer a read query by merging the newest entries of several sorted lists with a heap.

const SIMILAR = [
  { number: 23, title: 'Merge k Sorted Lists', relation: 'variation_of', pattern: 'a heap holds one head per list and pops the next item in order' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a design class combines two structures so every operation is fast' },
  { number: 981, title: 'Time Based Key-Value Store', relation: 'similar_to', pattern: 'values are stored in time order and a query searches that order' },
];

const CODE = `import heapq


class Twitter:
    def __init__(self):
        self.clock = 0
        self.tweets = {}
        self.follows = {}

    def postTweet(self, userId, tweetId):
        self.clock += 1
        self.tweets.setdefault(userId, []).append((self.clock, tweetId))

    def follow(self, followerId, followeeId):
        if followerId != followeeId:
            self.follows.setdefault(followerId, set()).add(followeeId)

    def unfollow(self, followerId, followeeId):
        self.follows.get(followerId, set()).discard(followeeId)

    def getNewsFeed(self, userId):
        sources = {userId} | self.follows.get(userId, set())
        heap = []
        for source in sources:
            posts = self.tweets.get(source)
            if posts:
                time, tweet_id = posts[-1]
                heap.append((-time, tweet_id, source, len(posts) - 1))
        heapq.heapify(heap)
        feed = []
        while heap and len(feed) < 10:
            _, tweet_id, source, index = heapq.heappop(heap)
            feed.append(tweet_id)
            if index > 0:
                time, previous_id = self.tweets[source][index - 1]
                heapq.heappush(heap, (-time, previous_id, source, index - 1))
        return feed
`;

export const template = {
  category: 'Design',
  pattern: 'Ordered event lists merged with a heap',
  templateName: 'ordered-lists-heap-merge',
  title: 'Design a social feed',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Feed length', text: 'Change how many items the read returns; the heap loop stops at that count and the merge stays the same.' },
    { name: 'Visibility rule', text: 'Change who may read a list (for example only followers of a given author); the set of sources is the only part that changes.' },
    { name: 'Ordering key', text: 'Sort by a different stored value, such as a score, by pushing that key as the first heap field instead of time.' },
  ],
  patterns: [
    { name: 'Append in arrival order', text: 'Each list is already sorted by time because the clock only moves forward, so the newest item is always at the end.' },
    { name: 'Heap of list heads', text: 'The heap holds one candidate per source, so each read costs about the number of sources plus the items returned, not all stored events.' },
    { name: 'Global clock', text: 'A single counter gives every event a unique time, which makes ties impossible and the merge order well defined.' },
  ],
};
