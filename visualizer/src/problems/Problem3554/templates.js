// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pair counts from categories. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1607, title: "Sellers With No Sales", relation: "similar_to", pattern: "group per key then filter" },
  { number: 1729, title: "Find Followers Count", relation: "similar_to", pattern: "count rows per key" },
];

const CODE = "def category_pairs(product_purchases, product_info):\n    merged = product_purchases.merge(product_info, on='product_id')\n    user_cats = merged[['user_id', 'category']].drop_duplicates()\n    pairs = []\n    for c1, c2 in combinations(sorted(user_cats.category.unique()), 2):\n        users1 = set(user_cats[user_cats.category == c1].user_id)\n        users2 = set(user_cats[user_cats.category == c2].user_id)\n        shared = len(users1 & users2)\n        if shared >= 2:\n            pairs.append((c1, c2, shared))\n    out = pd.DataFrame(pairs, columns=['category1', 'category2', 'shared_users'])\n    return out.sort_values(['shared_users', 'category1', 'category2'], ascending=[False, True, True])\n";

export const template = {
  category: "Database",
  pattern: "Pair counts from categories",
  templateName: "category-pair-counts",
  title: "Find Category Recommendation Pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pairs", text: "A pair is two categories that co-occur." },
    { name: "Count", text: "The count is how often the pair appears." },
    { name: "Order", text: "Output is sorted by count then name." },
  ],
  patterns: [
    { name: "Self join", text: "Join the table to itself on the shared key." },
    { name: "Group and sort", text: "Count pairs and sort the result." },
  ],
};
