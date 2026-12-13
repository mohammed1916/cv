// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the versioned-store method: keep each key's writes in timestamp order, and answer a read by binary searching for the latest write at or before the requested time.

const SIMILAR = [
  { number: 1146, title: 'Snapshot Array', relation: 'variation_of', pattern: 'each write is recorded with a version id, and a read binary searches that version history' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'find the boundary position in a sorted list with a lower-bound style binary search' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a hash map gives direct access by key, while a second structure tracks the order of use' },
];

const CODE = `class TimeMap:
    def __init__(self):
        self.store = {}

    def set(self, key, value, timestamp):
        self.store.setdefault(key, []).append((timestamp, value))

    def get(self, key, timestamp):
        entries = self.store.get(key, [])
        lo, hi = 0, len(entries) - 1
        ans = ''
        while lo <= hi:
            mid = (lo + hi) // 2
            if entries[mid][0] <= timestamp:
                ans = entries[mid][1]
                lo = mid + 1
            else:
                hi = mid - 1
        return ans
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Versioned lookup by binary search',
  templateName: 'sorted-history-binary-search',
  title: 'Time based key-value store',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query rule', text: 'Change which version counts as the answer (latest at or before, earliest at or after, exact match) and only the comparison and the direction of the search move.' },
    { name: 'Empty history', text: 'When a key has no writes yet, return the agreed default, such as an empty string or null, before any search starts.' },
    { name: 'Write order', text: 'If writes can arrive out of order, insert each new entry at its sorted position instead of appending, so the search still sees a sorted history.' },
  ],
  patterns: [
    { name: 'Keep history sorted', text: 'Writes arrive with increasing timestamps, so appending keeps each key\'s history sorted without any extra work.' },
    { name: 'Remember the last hit', text: 'Each time the midpoint qualifies, it is saved as the candidate and the search moves right to look for a later qualifying entry.' },
    { name: 'Search per key', text: 'Each key has its own history, so a read only searches the entries for that key and never scans the whole store.' },
  ],
};
