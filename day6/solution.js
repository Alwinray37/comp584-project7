const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8');

// Blank lines separate groups. Within a group, each line contains one person's yes answers.
const groups = input.trim().split("\n\n");
console.log(groups[0]);

// Part 1
// For each group, count questions that anyone answered yes to, then sum those counts.
let groupCount = groups.map(group => {
    const members = group.split('\n');
    // A set gives each question one entry, even when several members answer yes.
    let questions = new Set(); 

    for(let member of members){
        for(let letter of member){
            questions.add(letter); // this auto removes duplicates
        }
    }
    // map collects one count per group.
    return questions.size;
});

// reduce starts at zero and adds each group's count to the running total.
let sum = groupCount.reduce((total, count) => total + count, 0);
console.log("part 1:", sum);

// Part 2
// For each group, count questions that everyone answered yes to, then sum those counts.
let qs = 'abcdefghijklmnopqrstuvwxyz';
groupCount = groups.map(group => {
    const members = group.split('\n');
    let sharedQs = new Set();


    for(let char of qs){
        // Reset the flag for each letter. One missing yes rules out this question.
        let yes = true;
        for(let member of members){
            if(!member.includes(char)){ 
                yes = false;    
                // Stop checking members for this letter and move on to the next question.
                break; 
            }
        }
        // Add the letter after everyone has passed the check.
        if(yes) sharedQs.add(char);
    }
    return sharedQs.size;
})
// Sum the per-group counts using the same running-total approach as Part 1.
sum = groupCount.reduce((total, count) => total + count, 0); 
console.log("Part 2:", sum);
