// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sorted ordered sets. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1912, title: "Design Movie Rental System", relation: "variation_of", pattern: "ordered sets keyed by a rating or price" },
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "keyed state updated on every operation" },
  { number: 1845, title: "Seat Reservation Manager", relation: "similar_to", pattern: "smallest available item from a heap" },
];

const CODE = "import heapq\n\ndef food_ratings(foods, cuisines, ratings, operations, arguments):\n    cuisine_of = {}\n    rating_of = {}\n    heaps = {}\n    for f, c, r in zip(foods, cuisines, ratings):\n        cuisine_of[f] = c\n        rating_of[f] = r\n        heaps.setdefault(c, []).append((-r, f))\n    for h in heaps.values():\n        heapq.heapify(h)\n    out = []\n    for op, args in zip(operations, arguments):\n        if op == 'changeRating':\n            food, r = args\n            rating_of[food] = r\n            heapq.heappush(heaps[cuisine_of[food]], (-r, food))\n            out.append(None)\n        else:\n            heap = heaps[args[0]]\n            while -heap[0][0] != rating_of[heap[0][1]]:\n                heapq.heappop(heap)\n            out.append(heap[0][1])\n    return out\n";

export const template = {
  category: "Design",
  pattern: "Sorted ordered sets",
  templateName: "sorted-ordered-sets",
  title: "Design a Food Rating System",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cuisine", text: "Foods are grouped by cuisine, each group sorted by rating." },
    { name: "Tie-break", text: "Equal ratings are ordered by food name." },
    { name: "Rating change", text: "Changing a rating moves the food within its cuisine." },
  ],
  patterns: [
    { name: "Heap with lazy delete", text: "Stale entries are skipped when a rating changes." },
    { name: "Sorted by rating then name", text: "One sort key keeps the highest rating first." },
  ],
};
