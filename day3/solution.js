const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf8");

// The first row is the starting position. Start counting after the first move down.
const data = input.split("\n").slice(1);
// Part 1
// Count the trees hit when moving right three columns and down one row at a time.
let trees = 0; // counter of how many trees we hit (for part 1)
let pos = 0; // position at each iteration
// Part 2
// Count the trees hit on each of the five slopes and multiply those counts.
let p1 = 0, p2 = 0, p3 = 0, p4 = 0; // Current column for each Part 2 slope that moves down one row.
let m1 = 0, m2 = 0, m3 = 0, m4 = 0; // Tree counts in the same slope order.

// Process the slopes that visit every row together. Part 1 moves right three.
// The four Part 2 slopes move right one, three, five, or seven columns per row.
for(let row of data){
    // console.log(row);
    // The map repeats to the right, so wrap the column by the row width.
    pos = (pos+3) % row.length;
    if(row[pos] == "#"){
        trees++;
    }

    // Update the four Part 2 slopes that land on every row.
    p1 = (p1 +1) % row.length;
    if(row[p1] == "#"){
        m1++;
    }
    p2 = (p2 +3) % row.length;
    if(row[p2] == "#"){
        m2++;
    }
    p3 = (p3 +5) % row.length;
    if(row[p3] == "#"){
        m3++;
    }
    p4 = (p4 +7) % row.length;
    if(row[p4] == "#"){
        m4++;
    }
}

// Move right one and down two. Since the top row was removed, index 1 is the first landing row.
let p5 =0, m5 =0; 
for(let i = 1; i < data.length; i+=2){
    p5 = (p5 +1) % data[i].length;
    
    if(data[i][p5] == "#"){
        m5++;
    }
}
console.log("part one - r3,d1:" ,trees);
console.log("part two:", m1,m2,m3,m4,m5,"=",m1*m2*m3*m4*m5);

