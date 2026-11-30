export const STOCK_CODE = [
  "def maxProfit(prices):",
  "    minPrice = float('inf')",
  "    maxProfit = 0",
  "    for price in prices:",
  "        if price < minPrice:",
  "            minPrice = price",
  "        elif price - minPrice > maxProfit:",
  "            maxProfit = price - minPrice",
  "    return maxProfit",
];

export function parsePricesInput(input) {
  if (input == null) {
    throw new Error("Input cannot be empty");
  }

  let raw;
  if (Array.isArray(input)) {
    raw = input;
  } else if (typeof input === "string") {
    const trimmed = input.trim();
    if (!trimmed) {
      throw new Error("Input cannot be empty");
    }

    if (
      (trimmed.startsWith("[") && trimmed.endsWith("]")) ||
      (trimmed.startsWith("{") && trimmed.endsWith("}"))
    ) {
      try {
        raw = JSON.parse(trimmed);
      } catch {
        throw new Error("Invalid JSON format for stock prices");
      }
    } else if (
      trimmed.startsWith("[") ||
      trimmed.endsWith("]") ||
      trimmed.startsWith("{") ||
      trimmed.endsWith("}")
    ) {
      throw new Error("Invalid JSON format for stock prices");
    } else {
      const parts = trimmed.split(",");
      raw = parts.map((part) => {
        const item = part.trim();
        if (item === "") {
          throw new Error("Empty price value in comma-separated input");
        }
        const num = Number(item);
        if (!Number.isFinite(num)) {
          throw new Error(`Invalid price number: "${item}"`);
        }
        return num;
      });
    }
  } else {
    throw new Error("Prices must be an array or comma-separated string");
  }

  if (!Array.isArray(raw)) {
    throw new Error("Prices must be an array");
  }

  if (raw.length === 0) {
    throw new Error("Prices array must contain at least 1 price");
  }

  if (raw.length > 100) {
    throw new Error("Prices array exceeds limit (max 100 prices)");
  }

  const prices = raw.map((val, idx) => {
    if (typeof val !== "number" || !Number.isInteger(val)) {
      throw new Error(
        `Price at index ${idx} must be an integer, got ${JSON.stringify(val)}`,
      );
    }
    if (val < 0) {
      throw new Error(`Price at index ${idx} cannot be negative (${val})`);
    }
    if (val > 1000000) {
      throw new Error(
        `Price at index ${idx} exceeds maximum limit of 1,000,000 (${val})`,
      );
    }
    return val;
  });

  return prices;
}

export function buildStock1Story(input) {
  const prices = Object.freeze(parsePricesInput(input));
  const frames = [];

  let minPrice = Infinity;
  let minDay = -1;
  let maxProfit = 0;
  let bestBuyDay = -1;
  let bestSellDay = -1;

  // Frame 1: Line 2 - minPrice = float('inf')
  frames.push(
    Object.freeze({
      why: "We do this step and repeat it until every day has been checked. Infinity is the starting minimum, so the first price always becomes the first buy candidate.", compare: null,
      activeLine: 2,
      phase: "init",
      i: -1,
      currentPrice: null,
      minPrice: Infinity,
      minDay: -1,
      maxProfit: 0,
      bestBuyDay: -1,
      bestSellDay: -1,
      prospectiveProfit: null,
      message: "Initialize minPrice = ∞.",
      explanation:
        "Start minPrice at infinity so the first price visited will automatically become the initial candidate buy price.",
    }),
  );

  // Frame 2: Line 3 - maxProfit = 0
  frames.push(
    Object.freeze({
      why: "The best profit starts at zero, since doing nothing is always allowed.", compare: null,
      activeLine: 3,
      phase: "init",
      i: -1,
      currentPrice: null,
      minPrice: Infinity,
      minDay: -1,
      maxProfit: 0,
      bestBuyDay: -1,
      bestSellDay: -1,
      prospectiveProfit: null,
      message: "Initialize maxProfit = 0.",
      explanation:
        "Initialize maxProfit to 0. If no profitable trade is found, we make zero transactions.",
    }),
  );

  for (let i = 0; i < prices.length; i++) {
    const price = prices[i];

    // Frame: Line 4 - for price in prices:
    frames.push(
      Object.freeze({
        why: `Day ${i} is next in order, so its price ${price} is examined once.`, compare: null,
        activeLine: 4,
        phase: "scan",
        i,
        currentPrice: price,
        minPrice,
        minDay,
        maxProfit,
        bestBuyDay,
        bestSellDay,
        prospectiveProfit: null,
        message: `Day ${i}: Inspect price = ${price}.`,
        explanation: `Checking price on day ${i} (${price}) to see if it gives a lower buy price or a higher profit.`,
      }),
    );

    // Frame: Line 5 - if price < minPrice:
    const isLower = price < minPrice;
    frames.push(
      Object.freeze({
        why: isLower
          ? `${price} is below the lowest price so far, ${minPrice === Infinity ? "the first day" : minPrice}, so day ${i} is a better buy.`
          : `${price} is not below the lowest price so far, ${minPrice}, so the buy day stays day ${minDay}.`,
        compare: { left: { label: "Price", value: price }, right: { label: "minPrice", value: minPrice === Infinity ? "infinity" : minPrice }, op: isLower ? "<" : ">=", verdict: isLower ? "Lower, so it becomes the buy candidate." : "Not lower, so the buy price stays." },
        activeLine: 5,
        phase: "compare",
        i,
        currentPrice: price,
        minPrice,
        minDay,
        maxProfit,
        bestBuyDay,
        bestSellDay,
        prospectiveProfit: null,
        message: isLower
          ? `Check if price (${price}) < minPrice (${minPrice === Infinity ? "∞" : minPrice}): True.`
          : `Check if price (${price}) < minPrice (${minPrice}): False.`,
        explanation: isLower
          ? `Found a new lowest price (${price}) on day ${i}. This is our best buy candidate so far.`
          : `Price (${price}) is not lower than current minPrice (${minPrice}). Next, evaluate selling on day ${i}.`,
      }),
    );

    if (isLower) {
      minPrice = price;
      minDay = i;

      // Frame: Line 6 - minPrice = price
      frames.push(
        Object.freeze({
          why: `Day ${i} at ${price} becomes the buy day, so later sales are measured from ${price}.`, compare: null,
          activeLine: 6,
          phase: "update",
          i,
          currentPrice: price,
          minPrice,
          minDay,
          maxProfit,
          bestBuyDay,
          bestSellDay,
          prospectiveProfit: null,
          message: `Update minPrice = ${price} at day ${i}.`,
          explanation: `New buying baseline set to ${price} on day ${i}. Subsequent selling opportunities will measure profit from here.`,
        }),
      );
    } else {
      const prospectiveProfit = price - minPrice;
      const isNewMax = prospectiveProfit > maxProfit;

      // Frame: Line 7 - elif price - minPrice > maxProfit:
      frames.push(
        Object.freeze({
          why: `Selling on day ${i} at ${price} would earn ${prospectiveProfit}, which is compared with the best ${maxProfit} so far.`,
          compare: { left: { label: "Profit if sold today", value: prospectiveProfit }, right: { label: "maxProfit", value: maxProfit }, op: isNewMax ? ">" : "<=", verdict: isNewMax ? "Higher, so it is the new best trade." : "Not higher, so the best trade stays." },
          activeLine: 7,
          phase: "compare",
          i,
          currentPrice: price,
          minPrice,
          minDay,
          maxProfit,
          bestBuyDay,
          bestSellDay,
          prospectiveProfit,
          message: isNewMax
            ? `Check if profit (${price} − ${minPrice} = ${prospectiveProfit}) > maxProfit (${maxProfit}): True.`
            : `Check if profit (${price} − ${minPrice} = ${prospectiveProfit}) > maxProfit (${maxProfit}): False.`,
          explanation: isNewMax
            ? `Buying on day ${minDay} (${minPrice}) and selling on day ${i} (${price}) produces profit of ${prospectiveProfit}, beating ${maxProfit}!`
            : `Selling on day ${i} gives profit of ${prospectiveProfit}, which does not exceed current best profit of ${maxProfit}.`,
        }),
      );

      if (isNewMax) {
        maxProfit = prospectiveProfit;
        bestBuyDay = minDay;
        bestSellDay = i;

        // Frame: Line 8 - maxProfit = price - minPrice
        frames.push(
          Object.freeze({
            why: `The profit of ${maxProfit} is recorded with buy day ${minDay} and sell day ${i}.`, compare: null,
            activeLine: 8,
            phase: "update",
            i,
            currentPrice: price,
            minPrice,
            minDay,
            maxProfit,
            bestBuyDay,
            bestSellDay,
            prospectiveProfit,
            message: `Update maxProfit = ${maxProfit} (Buy Day ${minDay} @ ${minPrice}, Sell Day ${i} @ ${price}).`,
            explanation: `Recorded new best trade: buy on day ${minDay} for ${minPrice} and sell on day ${i} for ${price}, earning ${maxProfit}.`,
          }),
        );
      }
    }
  }

  // Frame: Line 9 - return maxProfit
  frames.push(
    Object.freeze({
      why: `The loop stops here because all ${prices.length} day(s) have been checked, so the best profit of ${maxProfit} is the answer.`, compare: null,
      activeLine: 9,
      phase: "done",
      i: -1,
      currentPrice: null,
      minPrice,
      minDay,
      maxProfit,
      bestBuyDay,
      bestSellDay,
      prospectiveProfit: null,
      message:
        maxProfit > 0
          ? `Complete! Max profit is ${maxProfit} (buy on day ${bestBuyDay} @ ${prices[bestBuyDay]}, sell on day ${bestSellDay} @ ${prices[bestSellDay]}).`
          : "Complete! Max profit is 0 (no profitable transaction possible).",
      explanation:
        maxProfit > 0
          ? `The single most profitable trade achieves a profit of ${maxProfit} by buying on day ${bestBuyDay} at ${prices[bestBuyDay]} and selling on day ${bestSellDay} at ${prices[bestSellDay]}.`
          : "Prices decrease or stay constant over time, so making 0 transactions is optimal.",
    }),
  );

  return {
    prices,
    minPrice,
    maxProfit,
    bestBuyDay,
    bestSellDay,
    frames,
  };
}

const MAX_PRICES = 60
const withMessages = frames => frames.map(frame => ({ ...frame, message: frame.message ?? frame.explanation ?? "" }))

// Accepts {"prices": [...]} JSON (the registry values shape) and returns validated prices.
export function parseInput(text) {
  let data = text
  if (typeof text === "string") {
    try { data = JSON.parse(text.trim()) } catch { throw new Error('Input must be JSON, e.g. {"prices": [7,1,5,3,6,4]}.') }
  }
  if (!data || typeof data !== "object" || !Array.isArray(data.prices)) throw new Error('Input must be an object with a "prices" array.')
  if (data.prices.length < 1 || data.prices.length > MAX_PRICES) throw new Error(`Use between 1 and ${MAX_PRICES} prices for this trace.`)
  for (const p of data.prices) if (!Number.isInteger(p) || p < 0 || p > 10000) throw new Error("Prices must be integers from 0 to 10000.")
  return { prices: data.prices }
}

// The scene's story builder runs unchanged; its frames carry phase, activeLine and message.
export function buildTrace(input) {
  const story = buildStock1Story(JSON.stringify(input.prices))
  return { ...story, input, result: story.maxProfit, frames: withMessages(story.frames) }
}

export const code = STOCK_CODE.map((text, index) => ({ line: index + 1, text }))

export const python = `def max_profit(prices):
    lowest = prices[0]
    best = 0
    for price in prices[1:]:
        best = max(best, price - lowest)
        lowest = min(lowest, price)
    return best
`

// Python playback: pseudocode activeLine -> Python line doing the same step.
export const pythonLineMap = { 2: 2, 3: 3, 4: 4, 5: 6, 6: 6, 7: 5, 8: 5, 9: 7 }
