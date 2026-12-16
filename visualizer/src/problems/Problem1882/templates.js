// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Two heaps.

const SIMILAR = [
  { number: 1834, title: "Single-Threaded CPU", relation: 'similar_to', pattern: "heap scheduling" },
  { number: 2402, title: "Meeting Rooms III", relation: 'similar_to', pattern: "two heaps for rooms" },
];

const CODE = `def assign_tasks(servers, tasks):
    import heapq
    free = [(w, i) for i, w in enumerate(servers)]
    heapq.heapify(free)
    busy, out, t = [], [], 0
    for j, d in enumerate(tasks):
        t = max(t, j)
        if not free:
            t = max(t, busy[0][0])
        while busy and busy[0][0] <= t:
            end, w, i = heapq.heappop(busy)
            heapq.heappush(free, (w, i))
        w, i = heapq.heappop(free)
        heapq.heappush(busy, (t + d, w, i))
        out.append(i)
    return out
`;

export const template = {
  category: "Heap",
  pattern: "Two heaps",
  templateName: 'problem1882-main',
  title: "Process Tasks Using Servers",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Priority", text: "Change the tie rule." },
    { name: "Time", text: "Jump the clock." },
  ],
  patterns: [
    { name: "Free and busy heaps", text: "Two pools." },
    { name: "Release then assign", text: "Move first." },
  ],
};
