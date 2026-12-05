// Day 5: Binary Boarding

const fs = require('fs');
const input = fs.readFileSync("input.txt", 'utf8');

// Part 1
// Decode each boarding pass and find the highest seat ID.
let highestSeatId = 0;
// Store the occupied IDs during decoding so Part 2 can look up missing seats.
let seats = new Set();
input.trim().split("\n").forEach(line => {
    // The first seven letters select a row, and the last three select a column.
    const row = line.slice(0, -3);
    const col = line.slice(-3); 
    
    
    let rowLow = 0;
    let rowHigh = 127;
    let rowMid = calcMid(rowLow, rowHigh);

    // Keep the selected half of the inclusive row range after each letter.
    for(let letter of row) {
        if(letter == "F"){
            rowHigh = rowMid;
            rowMid = calcMid(rowLow, rowHigh);
        }
        if(letter == "B"){
            rowLow = rowMid +1;
            rowMid = calcMid(rowLow, rowHigh);
        }
    };

    let colLow = 0;
    let colHigh = 7;
    let colMid = calcMid(colLow, colHigh);

    // Apply the same split to the eight columns using the left and right letters.
    for(let letter of col){
        if(letter == "R"){
            colLow = colMid +1;
            colMid = calcMid(colLow, colHigh);
        }
        if(letter == "L"){
            colHigh = colMid;
            colMid = calcMid(colLow, colHigh);
        }
    }
    // Each row contributes eight IDs. The column is the offset within that row.
    let seatID = (rowMid * 8) + colMid;
    if(highestSeatId < seatID){highestSeatId = seatID};
    seats.add(seatID);
    // console.log("row:", rowMid,"col:", colMid, "seatID:", seatID);
});


function calcMid(low, high){
    // The rounded-down midpoint is the last number in the lower half.
    return Math.floor((low+high)/2);
}

console.log("Part 1: Highest Seat ID:", highestSeatId);

// Part 2
// Find the missing seat whose neighboring IDs are both occupied.
let mySeat =0;
// Search for an empty ID between two occupied IDs. Missing seats at the ends fail this check.
for(let i = 0; i < highestSeatId; i++){
    if(seats.has(i)){
        continue;
    }else if(seats.has(i - 1) && seats.has(i + 1)){
        mySeat = i;
    }
}
console.log("part 2:", mySeat);
