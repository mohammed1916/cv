// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `def passengers_per_bus(buses, passengers):
    order = sorted(buses, key=lambda b: (b["arrival_time"], b["bus_id"]))
    boarded = 0
    counts = {}
    for bus in order:
        arrived = sum(1 for p in passengers if p["arrival_time"] <= bus["arrival_time"])
        taken = min(boarded + bus["capacity"], arrived)   # everyone who arrived and waits
        counts[bus["bus_id"]] = taken - boarded
        boarded = taken
    return counts
`;

export const template = {
  category: 'Simulation',
  pattern: 'Waiting queue served in time order',
  templateName: 'waiting-queue-by-time',
  title: 'Passengers boarding each bus from a waiting queue',
  similarProblems: [
    { number: 2142, title: "The Number of Passengers in Each Bus I", relation: "variation_of", pattern: "each passenger takes the first bus at or after arrival" },
    { number: 1204, title: "Last Person to Fit in the Bus", relation: "similar_to", pattern: "keep a running total against a capacity limit" },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Capacity', text: 'Change the take rule if a bus takes a different number, such as all waiting people.' },
    { name: 'Counting arrivals', text: 'Use a sorted list and a pointer instead of rescanning when the input is large.' },
    { name: 'Ties in time', text: 'Keep the stated tie break so buses with the same time are served in a fixed order.' },
  ],
  patterns: [
    { name: 'Time order', text: 'Serving in time order means each bus only sees people who arrived before it.' },
    { name: 'Carry the leftover', text: 'People not boarded wait for the next bus, so their count carries forward.' },
    { name: 'Take the minimum', text: 'A bus takes the smaller of its capacity and the waiting group.' },
  ],
};
