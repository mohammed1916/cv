// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pair counts from sales. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1607, title: "Sellers With No Sales", relation: "similar_to", pattern: "group sales per seller" },
  { number: 1729, title: "Find Followers Count", relation: "similar_to", pattern: "count rows per key" },
];

const CODE = "def product_pairs(product_purchases, product_info):\n    kept = product_purchases[product_purchases.quantity > 0]\n    bought = kept.merge(product_info, on='product_id')[['user_id', 'product_id', 'category']].drop_duplicates()\n    cat = product_info.set_index('product_id').category\n    pairs = []\n    for a, b in combinations(sorted(bought.product_id.unique()), 2):\n        if cat[a] != cat[b]:\n            continue\n        common = set(bought[bought.product_id == a].user_id) & set(bought[bought.product_id == b].user_id)\n        if len(common) >= 2:\n            pairs.append((a, b, len(common)))\n    out = pd.DataFrame(pairs, columns=['product1_id', 'product2_id', 'customer_count'])\n    return out.sort_values(['customer_count', 'product1_id', 'product2_id'], ascending=[False, True, True])\n";

export const template = {
  category: "Database",
  pattern: "Pair counts from sales",
  templateName: "pair-counts-sales",
  title: "Find Product Recommendation Pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pairs", text: "A pair is two products bought together." },
    { name: "Count", text: "The count is how often the pair appears." },
    { name: "Order", text: "Pairs are sorted by count then name." },
  ],
  patterns: [
    { name: "Self join", text: "Join the sales table with itself on the order." },
    { name: "Group and sort", text: "Count pairs and sort the result." },
  ],
};
