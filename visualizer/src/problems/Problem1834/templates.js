// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort by time and heap by duration.

const SIMILAR = [
  { number: 1882, title: "Process Tasks Using Servers", relation: 'similar_to', pattern: "heap of free resources" },
  { number: 621, title: "Task Scheduler", relation: 'similar_to', pattern: "scheduling greedy" },
];

const CODE = `def get_order(tasks):
    import heapq
    jobs = sorted((e, p, i) for i, (e, p) in enumerate(tasks))
    heap, order, t, k = [], [], 0, 0
    while k < len(jobs) or heap:
        if not heap and t < jobs[k][0]:
            t = jobs[k][0]
        while k < len(jobs) and jobs[k][0] <= t:
            heapq.heappush(heap, (jobs[k][1], jobs[k][2]))
            k += 1
        p, i = heapq.heappop(heap)
        t += p
        order.append(i)
    return order
`;

export const template = {
  category: "Heap",
  pattern: "Sort by time and heap by duration",
  templateName: 'problem1834-main',
  title: "Single-Threaded CPU",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Tie rule", text: "Smaller index first." },
    { name: "Rule", text: "Priority by duration." },
  ],
  patterns: [
    { name: "Time jump", text: "Skip idle time." },
    { name: "Ready heap", text: "Tasks that have arrived." },
  ],
};
