const fs = require('fs');
const input = fs.readFileSync("input.txt", 'utf8');

// Each line describes one outer color and the bags it directly contains.
const rules = input.trim().replaceAll('\r\n', '\n').split('\n');
const rulesArr = rules.map(rule => {
    return rule.split(" bags contain ");
});

// For each inner bag color, store the outer colors that can hold it directly.
const parents = new Map();
// For each outer bag color, store its direct contents and their quantities.
const children = new Map();
for (const [outer, contents] of rulesArr) {
    // An empty bag adds no containment relationships.
    if (contents === 'no other bags.') continue;

    const containedBags = [];
    for (const item of contents.split(', ')) {
        // The first word is the quantity, and the last word is "bag" or "bags".
        const words = item.split(' ');
        const inner = words.slice(1, -1).join(' ');
        containedBags.push({ color: inner, quantity: Number(words[0]) });

        // An inner color can appear in several rules, so keep every possible parent.
        if (!parents.has(inner)) parents.set(inner, []);
        parents.get(inner).push(outer);
    }
    children.set(outer, containedBags);
}

// Part 1
// Count the colors that can contain a shiny gold bag directly or through other bags.
// Work outward from shiny gold and count each outer color once.
const seen = new Set();
// Pending colors have been found and still need their outer bags checked.
const pending = ['shiny gold'];
while (pending.length > 0) {
    const color = pending.pop();

    for (const outer of parents.get(color) ?? []) {
        if (seen.has(outer)) continue;

        // This parent can hold shiny gold. Its own parents can hold shiny gold too.
        seen.add(outer);
        pending.push(outer);
    }
}

console.log('Part 1:', seen.size);

// Part 2
// Count every individual bag inside one shiny gold bag, including nested bags.
// Reuse a color's total when the same bag appears in multiple rules.
const bagTotals = new Map();
// Return the number of bags inside one bag of this color.
function countInside(color) {
    if (bagTotals.has(color)) return bagTotals.get(color);

    // An empty bag has no children, so its total stays at zero.
    let total = 0;
    for (const { color: inner, quantity } of children.get(color) ?? []) {
        // Count one inner bag plus its nested contents, then multiply by the number of copies.
        total += quantity * (1 + countInside(inner));
    }

    bagTotals.set(color, total);
    return total;
}

console.log('Part 2:', countInside('shiny gold'));
