const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8');
// Normalize line endings and turn each line into a number for the sum checks.
const numbers = input.trim().replaceAll('\r\n', '\n').split('\n').map(Number);

// Part 1
// Find the first number that cannot be formed by adding two different values
// from the numbers immediately before it.
function findFirstInvalid(numbers, preambleLength) {
    // The preamble supplies the first window. The first candidate comes right after it.
    for (let i = preambleLength; i < numbers.length; i++) {
        const target = numbers[i];
        // slice stops before i, so the set contains only the preceding values.
        // Building a new set each time drops values that have fallen out of the window.
        const previous = new Set(numbers.slice(i - preambleLength, i));
        let valid = false;

        // Subtract each value from the target to find the second number it needs.
        for (const value of previous) {
            const complement = target - value;
            // The complement must appear in this window and differ from the first value.
            if (complement !== value && previous.has(complement)) {
                valid = true;
                // One matching pair is enough to pass this candidate.
                break;
            }
        }

        // Candidates are checked in order, so the first failure is the answer.
        if (!valid) return target;
    }
}

const invalidNumber = findFirstInvalid(numbers, 25);
console.log('Part 1:', invalidNumber);

// Part 2
// Find a contiguous range of at least two numbers that sums to the invalid number.
// The weakness is the smallest number in that range plus the largest.
function findEncryptionWeakness(numbers, target) {
    // Store each running total with the index just after the values it includes.
    const firstIndexForTotal = new Map([[0, 0]]);
    let total = 0;

    for (let end = 1; end <= numbers.length; end++) {
        total += numbers[end - 1];

        // The difference between two running totals is the sum of the range between them.
        const start = firstIndexForTotal.get(total - target);
        if (start !== undefined && end - start >= 2) {
            let smallest = numbers[start];
            let largest = numbers[start];
            for (let i = start + 1; i < end; i++) {
                smallest = Math.min(smallest, numbers[i]);
                largest = Math.max(largest, numbers[i]);
            }
            return smallest + largest;
        }

        // Keeping the earliest index gives the longest range for a repeated total.
        if (!firstIndexForTotal.has(total)) firstIndexForTotal.set(total, end);
    }
}

console.log('Part 2:', findEncryptionWeakness(numbers, invalidNumber));
