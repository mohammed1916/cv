// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sorted ordered sets. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2353, title: "Design a Food Rating System", relation: "similar_to", pattern: "ordered sets per category with a tie-break" },
  { number: 1845, title: "Seat Reservation Manager", relation: "similar_to", pattern: "smallest available item from a heap" },
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "keyed state updated on every request" },
];

const CODE = "from bisect import bisect_left, insort\n\nclass MovieRentingSystem:\n    def __init__(self, n, entries):\n        self.price = {}\n        self.unrented = {}\n        self.rented = []\n        for shop, movie, p in entries:\n            self.price[(shop, movie)] = p\n            self.unrented.setdefault(movie, [])\n            insort(self.unrented[movie], (p, shop))\n\n    def search(self, movie):\n        return [shop for _, shop in self.unrented.get(movie, [])[:5]]\n\n    def rent(self, shop, movie):\n        p = self.price[(shop, movie)]\n        lst = self.unrented[movie]\n        del lst[bisect_left(lst, (p, shop))]\n        insort(self.rented, (p, shop, movie))\n\n    def drop(self, shop, movie):\n        p = self.price[(shop, movie)]\n        del self.rented[bisect_left(self.rented, (p, shop, movie))]\n        insort(self.unrented.setdefault(movie, []), (p, shop))\n\n    def report(self):\n        return [[shop, movie] for _, shop, movie in self.rented[:5]]\n";

export const template = {
  category: "Design",
  pattern: "Sorted ordered sets",
  templateName: "sorted-ordered-sets",
  title: "Design Movie Rental System",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Free and rented", text: "Each shop copy is either free or rented, and only free copies are searched." },
    { name: "Cheapest five", text: "A search returns the five cheapest free shops for a movie." },
    { name: "Return a copy", text: "Returning a copy places it back in the free set." },
  ],
  patterns: [
    { name: "Sorted by price", text: "Keep free copies ordered by price and shop." },
    { name: "Move between sets", text: "Renting moves an entry between the two sorted sets." },
    { name: "Binary search removal", text: "Locate an entry by key before deleting it." },
  ],
};
