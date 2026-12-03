// given the list of numbers, find the two that add to 2020 and multiple them
// return the product 

const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf8");

// input is currently string, convert to array of nums
// remoivng white space, split the string to an array, and convert to number
const data = input.trim().split("\n").map(Number);

// creating a hash set for fast lookup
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

seen.clear();
console.log("Part two");
// part two, find 3 numbers that add to 2020, return their product. 

for (let num of data){
    let comp = 2020-num;
    
    for (let a of seen){
        let compB = comp - a; 

        if(seen.has(compB)){
            console.log(comp, a, compB, "=", num*a*compB);
            break;
        }
    }

    seen.add(num);

}