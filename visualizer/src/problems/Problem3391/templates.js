// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: "similar_to", pattern: "prefix sums over a grid" },
  { number: 705, title: "Design HashSet", relation: "general_pattern", pattern: "a design that keeps set operations fast" },
];

const CODE = "class Matrix3D:\n    def __init__(self, n):\n        self.layers = [0] * n          # count of ones in each layer\n    def set(self, x, y, z):\n        self.layers[x] += 1\n    def layer_with_most(self):\n        return max(range(len(self.layers)), key=lambda i: self.layers[i])\n";

export const template = {
  category: "Design",
  pattern: "Layer counts with a matrix of sums",
  templateName: "layer-count-matrix",
  title: "Design a 3D Binary Matrix with Efficient Layer Tracking",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Layer", text: "Each layer keeps its own count." },
    { name: "Update", text: "A change updates one layer count." },
    { name: "Query", text: "The query reads the layer totals." },
  ],
  patterns: [
    { name: "Count per layer", text: "Keep a running total per layer." },
    { name: "Constant update", text: "Each change is one step." },
    { name: "Max query", text: "Compare the layer counts." },
  ],
};
