const fs = require('fs');
const input = fs.readFileSync("input.txt", 'utf8');

// Normalize Windows line endings and read one operation and signed argument per line.
const lines = input.trim().replaceAll('\r\n', '\n').split('\n');
const instructions = lines.map(line => {
    const [operation, text] = line.split(' ');
    return { operation, argument: Number(text) };
});

// Part 1
// Report the accumulator just before an instruction in the original program would repeat.
// Part 2 reuses this runner and passes the index of the instruction to swap.
function runProgram(swapIndex = -1) {
    // Each attempt starts at the first instruction with a fresh accumulator.
    const visited = new Set();
    let i = 0;
    let accumulator = 0;

    // Stop before executing an instruction twice or stepping outside the program.
    while (i >= 0 && i < instructions.length && !visited.has(i)) {
        visited.add(i);

        let { operation, argument } = instructions[i];
        // Swap the operation for this run only. Keep its original argument.
        if (i === swapIndex) operation = operation === 'jmp' ? 'nop' : 'jmp';

        switch (operation) {
            case 'acc':
                accumulator += argument;
                i++;
                break;
            case 'jmp':
                // The offset is relative to the current instruction.
                i += argument;
                break;
            case 'nop':
                i++;
                break;
        }
    }

    // Normal termination lands exactly one instruction past the last index.
    return { accumulator, terminated: i === instructions.length };
}

// Part 2
// Swap one jmp or nop and report the accumulator when the repaired program terminates.
function repairProgram() {
    for (let i = 0; i < instructions.length; i++) {
        if (instructions[i].operation === 'acc') continue;

        const result = runProgram(i);
        if (result.terminated) return result.accumulator;
    }

    throw new Error('No single instruction swap repaired the program.');
}

console.log('Part 1:', runProgram().accumulator);
console.log('Part 2:', repairProgram());
