// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy heap: among the projects you can afford now, always take the largest profit, and push newly affordable ones as capital grows.

const SIMILAR = [
  { number: 1046, title: "Last Stone Weight", relation: 'similar_to', pattern: "repeatedly take the largest value from a max-heap" },
  { number: 630, title: "Course Schedule III", relation: 'variation_of', pattern: "take the best available item and swap out a worse one when needed" },
  { number: 857, title: "Minimum Cost to Hire K Workers", relation: 'similar_to', pattern: "sort by one key and keep a heap over the other" },
];

const CODE = `import heapq

class Solution:
    def findMaximizedCapital(self, k: int, w: int, profits: List[int], capital: List[int]) -> int:
        projects = sorted(zip(capital, profits))
        heap, i = [], 0
        for _ in range(k):
            while i < len(projects) and projects[i][0] <= w:
                heapq.heappush(heap, -projects[i][1])
                i += 1
            if not heap:
                break
            w -= heapq.heappop(heap)
        return w
`;

export const template = {
  category: "Heap",
  pattern: "Sort by cost, then a max-heap of affordable profits",
  templateName: "greedy-affordable-heap",
  title: "IPO",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Maximise count, not capital", text: "Use the same affordable heap but count the projects taken." },
    { name: "Minimise cost", text: "Use a min-heap of costs over the projects that can be reached by profit." },
    { name: "Limit per type", text: "Keep one heap per category and take from the category with the best profit." },
  ],
  patterns: [
    { name: "Greedy on the best affordable item", text: "Taking the largest profit now never blocks a better choice later, because capital only grows." },
    { name: "Sort once, heap the frontier", text: "Projects are sorted by cost so each becomes affordable once and enters the heap once." },
  ],
};
