// Day 1: Find the entries that add to 2020 and report their product.

const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf8");

// Trim the input, split it into lines, and convert each expense to a number.
const data = input.trim().split("\n").map(Number);

// Part 1
// Find two expenses that add to 2020 and report their product.
// Look up complements among earlier entries before recording the current one.
const seen = new Set();

for(let num of data){
    // using the complement of 2020 minus the num to find which number we need to find
    let comp = 2020 - num;

    // if the hash set has the complement number, then log the product between the num and the complement
    if (seen.has(comp)){
        console.log(num, comp,"=", num*comp);
        break; // break to stop iterating once found 
    }
    
    // add the num to the hash set 'seen' 
    seen.add(num);
}

// Part 2
// Find three expenses that add to 2020 and report their product.
// Start the three-entry search with an empty set of earlier expenses.
seen.clear();
console.log("Part two");

for (let num of data){
    // Once we choose num, the other two entries must add up to comp.
    let comp = 2020-num;
    
    for (let a of seen){
        // After choosing a, compB is the remaining amount needed to reach 2020.
        let compB = comp - a; 

        if(seen.has(compB)){
            console.log(comp, a, compB, "=", num*a*compB);
            break;
        }
    }

    seen.add(num);

}
