const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8');
// Normalize line endings, then convert each line from text to a numeric rating.
const adapters = input.trim().replaceAll('\n\n', '\n').split('\n').map(Number);

// Part 1
// Use every adapter and multiply the counts of 1-jolt and 3-jolt differences.
// Each connection increases the joltage. Sorting gives the order that uses every adapter.
adapters.sort((a, b) => a - b);
// Add both endpoints so their gaps are included in the count.
adapters.unshift(0);
const device = adapters[adapters.length - 1] + 3;
adapters.push(device);

// Store the count of each difference at the index matching its joltage.
const differences = [0, 0, 0, 0];
for (let i = 1; i < adapters.length; i++) {
    const gap = adapters[i] - adapters[i - 1];
    differences[gap]++;
}

console.log('Part 1:', differences[1] * differences[3]);

// Part 2
// Count all valid routes from the outlet to the device, allowing adapters to be skipped.
// Each map entry gives the number of routes from the outlet to that rating.
// Start with one route at 0 jolts, before adding any adapters. BigInt keeps counts exact.
const ways = new Map([[0, 1n]]);
for (let i = 1; i < adapters.length; i++) {
    const rating = adapters[i];

    // Lower ratings have already been processed. Add the routes from each possible last step.
    // The ?? operator supplies 0n when a lower rating is missing.
    const total = (ways.get(rating - 1) ?? 0n)
        + (ways.get(rating - 2) ?? 0n)
        + (ways.get(rating - 3) ?? 0n);
    ways.set(rating, total);
}

// The device is the final rating. Node prints the BigInt count with an n suffix.
console.log('Part 2:', ways.get(device));
