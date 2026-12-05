// Day 5: Binary Boarding
// sample input : BFBBFBFRRR

const fs = require('fs');
const input = fs.readFileSync("input.txt", 'utf8');

// Part 1
// Decode each boarding pass and find the highest seat ID.

let highestSeatId = 0; // varaible to save the highest seat ID, will be compared to each seatId later
// Store the Seat IDs during decoding so Part 2 can look up missing seats.
// set is a js collection that stores unique values 
let seats = new Set();

// Use the first seven letters to find the row (0–127). 
// if F keep the lower half and if B keep the upper half.
input.trim().split("\n").forEach(line => {
    // The first seven letters select a row, and the last three select a column.
    const row = line.slice(0, -3);
    const col = line.slice(-3); 
    
    // initialize variables ranges
    let rowLow = 0;
    let rowHigh = 127;
    let rowMid = calcMid(rowLow, rowHigh);

    // Keep the selected half of the inclusive row range after each letter.
    for(let letter of row) {
        // if letter is F, set the rowHigh to mid, 
        // recalculate the new mid value
        if(letter == "F"){
            rowHigh = rowMid;
            rowMid = calcMid(rowLow, rowHigh);
        }
        // if letter is B, set the lowval to the mid 
        // recalculate mid, add 1 
        // in the example given, from range 0-127, lower range is 0-63, high range would be 64-127 -- midpoint is 63.5 
        if(letter == "B"){
            rowLow = rowMid +1;
            rowMid = calcMid(rowLow, rowHigh);
        }
    };

    // initializing the variables for col
    // same idea as finding the Row number 
    let colLow = 0;
    let colHigh = 7;
    let colMid = calcMid(colLow, colHigh);

    // Apply the same split to the eight columns using the left and right letters.
    for(let letter of col){
        // if R, take the higher range 4-7
        if(letter == "R"){
            colLow = colMid +1;
            colMid = calcMid(colLow, colHigh);
        }
        // if L, take the lower range
        if(letter == "L"){
            colHigh = colMid;
            colMid = calcMid(colLow, colHigh);
        }
    }
    // to get the seat ID, multiply (row x 8) plus col
    let seatID = (rowMid * 8) + colMid;
    
    // checks the current highest seatId against the current seatId to see which is higher, 
    // update highest if highest is less
    if(highestSeatId < seatID){highestSeatId = seatID};

    // adding the current seatId to the set for part 2
    seats.add(seatID);
    // console.log("row:", rowMid,"col:", colMid, "seatID:", seatID);
});

// helper function to find the mid point value
function calcMid(low, high){
    // The rounded-down midpoint is the last number in the lower half.
    return Math.floor((low+high)/2);
}

console.log("Part 1: Highest Seat ID:", highestSeatId);

// Part 2
// Find the missing seat whose neighboring IDs are both occupied.
let mySeat = 0;
// Search for an empty ID between two occupied IDs. Missing seats at the ends fail this check.
// iterating from 0 to the highest seat id, 
// if the seat exists, then continue
// if not, then check if the seats next to is (seatID + and - 1) exists in the set
// if they exist, then that is my seat number
for(let i = 0; i < highestSeatId; i++){
    if(seats.has(i)){
        continue;
    }else if(seats.has(i - 1) && seats.has(i + 1)){
        mySeat = i;
    }
}
console.log("part 2:", mySeat);
