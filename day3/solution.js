const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf8");

// get the data from the input except the first one because we dont need it
const data = input.split("\n").slice(1);
let trees = 0; // counter of how many trees we hit (for part 1)
let pos = 0; // position at each iteration
let p1 = 0, p2 = 0, p3 = 0, p4 = 0; // position vars
let m1 = 0, m2 = 0, m3 = 0, m4 = 0; // slopes var to keep the trees hit

// for each row, increase postion by 3, check current position if we hit a tree
// increment trees if we hit a tree
// for part 2, track the trees at each slope:
// 1/1, 3/1, 5/1, 7/1
for(let row of data){
    // console.log(row);
    pos = (pos+3) % row.length; // using modulo to wrap around the row depending on the length of the row
    if(row[pos] == "#"){
        trees++;
    }

    // part 2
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

// track the trees hit at slope 1/2
let p5 =0, m5 =0; 
for(let i = 1; i < data.length; i+=2){
    p5 = (p5 +1) % data[i].length;
    
    if(data[i][p5] == "#"){
        m5++;
    }
}
console.log("part one - r3,d1:" ,trees);
console.log("part two:", m1,m2,m3,m4,m5,"=",m1*m2*m3*m4*m5);

