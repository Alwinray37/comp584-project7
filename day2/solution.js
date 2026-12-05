const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf8");

// To try to debug the problem, they have created a list (your puzzle input) of passwords (according to the corrupted database) and the corporate policy when that password was set.

// For example, suppose you have the following list:
    // 1-3 a: abcde
    // 1-3 b: cdefg
    // 2-9 c: ccccccccc
// Each line gives the password policy and then the password. The password policy indicates the lowest and highest number of times a given letter must appear for the password to be valid. For example, 1-3 a means that the password must contain a at least 1 time and at most 3 times.

// In the above example, 2 passwords are valid. The middle password, cdefg, is not; it contains no instances of b, but needs at least 1. The first and third passwords are valid: they contain one a or nine c, both within the limits of their respective policies.

// How many passwords are valid according to their policies?

// Parse each line into three pieces: the two policy numbers, the letter with its colon, and the password.
let data = input.trim().split("\n");
data = data.map(el => el.split(" "));
// console.log(data);

// Part 1
// Count passwords whose policy letter appears within the allowed range.
let validCount = 0;

// for each set in data, check if its valid 
for(const el of data){
    // get the first part of the array, which is a range 'a-b'
    // split it, and save each as a Number
    // console.log(el);
    let nums = el[0].split("-");
    // console.log(nums);
    let ruleMin = Number(nums[0]);
    let ruleMax = Number(nums[1]);
    let count = 0;

    // grab the letter part of the array
    // remove the colon
    let letter = el[1].slice(0, -1);
    // console.log(letter);

    // Count occurrences of the policy letter in the password.
    for(let passLetter of el[2]){
        if(passLetter == letter){count ++;}
    }
    // Both bounds are inclusive. A matching count makes this password valid.
    if(count <= ruleMax && count >= ruleMin){
        // console.log("valid", el);
        validCount++;
    }
}
console.log("part one", validCount);

// Part 2
// Count passwords whose policy letter appears at exactly one of the two specified positions.
// Each policy actually describes two positions in the password, where 1 means the first character, 2 means the second character, and so on. (Be careful; Toboggan Corporate Policies have no concept of "index zero"!) Exactly one of these positions must contain the given letter. Other occurrences of the letter are irrelevant for the purposes of policy enforcement.

// Given the same example list from above:

// 1-3 a: abcde is valid: position 1 contains a and position 3 does not.
// 1-3 b: cdefg is invalid: neither position 1 nor position 3 contains b.
// 2-9 c: ccccccccc is invalid: both position 2 and position 9 contain c.

// count for valid passwords based on the second policy
let validPt2 = 0;

/*  for each sub-array in data, 
    get the positions a and b from 'a-b'
    get the letter to be checked
    get the password
*/
for(const arr of data){
    let positions = arr[0].split("-");
    // Convert both policy positions from one-based numbering to zero-based indexes.
    let p1 = Number(positions[0]) - 1;
    let p2 = Number(positions[1]) - 1;
    // console.log(positions, p1, p2);

    let letter = arr[1].slice(0, -1);
    let pass = arr[2];

    // if both indexes of the password are the letter then skip
    if(letter == pass[p1] && letter == pass[p2]){
        continue;
    }
    // Two matches were already skipped, so either match here means exactly one.
    if(letter == pass[p1] || letter == pass[p2]){
        validPt2++;
        // console.log(p1, p2, letter, pass);
    }

}

console.log("Part two:", validPt2);
