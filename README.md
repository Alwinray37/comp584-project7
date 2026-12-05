# Project 7 - Advent of code

## Progress

![Advent of Code 2020 calendar showing 16 stars for Days 1–8](./Screenshot%202026-12-04%20at%204.23.58%E2%80%AFPM.png)

## Instructions
Complete the first 10 days of the 2020 Advent of CodeLinks to an external site. challenges using Node.js

Include thorough inline comments explaining your logic, implementation approach, and understanding of each problem.

See [Built-in methods and functions](#built-in-methods-and-functions) for official Node.js and MDN documentation.

Submission Deliverables:

Submit the URL to your public GitHub repository containing all solution files (e.g., organized by day in a clean README.md).

## Built-in methods and functions

### Universal (Days 1–8)

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `require()` | Loads the file system module. | [Node.js](https://nodejs.org/api/modules.html#requireid) |
| `fs.readFileSync()` | Reads the puzzle input as UTF-8 text. | [Node.js](https://nodejs.org/api/fs.html#fsreadfilesyncpath-options) |
| `console.log()` | Prints puzzle results. | [Node.js](https://nodejs.org/api/console.html#consolelogdata-args) |
| `String.prototype.split()` | Divides the input into lines, records, or fields. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) |

### Day 1

- **Part 1** — Find two expenses that sum to 2020 and multiply them.
- **Part 2** — Find three expenses that sum to 2020 and multiply them.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the expense list. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `Array.prototype.map()` | Converts each expense entry with Number(). | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) |
| `Number()` | Converts expense entries from strings to numbers. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) |
| `new Set()` | Creates a set of seen expenses. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) |
| `Set.prototype.add()` | Records a seen expense. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) |
| `Set.prototype.has()` | Checks for an expense that completes the target sum. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has) |
| `Set.prototype.clear()` | Resets the set before Part 2. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/clear) |

### Day 2

- **Part 1** — Count passwords whose policy letter occurs within the allowed range.
- **Part 2** — Count passwords with the policy letter at exactly one of the two specified positions.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the password records. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `Array.prototype.map()` | Splits each password record into its components. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) |
| `Number()` | Converts policy limits and positions to numbers. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) |
| `String.prototype.slice()` | Removes the colon after the policy letter. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice) |

### Day 3

- **Part 1** — Count trees along the right-three, down-one slope.
- **Part 2** — Multiply the tree counts from the five specified slopes.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `Array.prototype.slice()` | Skips the first row of the terrain map. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) |

### Day 4

- **Part 1** — Count passports that have all seven required fields.
- **Part 2** — Count passports whose seven required fields also pass their validation rules.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the passport input. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `String.prototype.includes()` | Searches passport text for field names. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) |
| `String.prototype.replaceAll()` | Replaces line breaks within each passport with spaces. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll) |
| `String.prototype.indexOf()` | Locates the first colon in each field. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf) |
| `String.prototype.slice()` | Extracts passport keys, values, and parts of field values. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice) |
| `Number()` | Converts numeric text during validation. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) |
| `Array.prototype.includes()` | Checks the list of allowed eye colors. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes) |
| `new Set()` | Tracks required fields that still need to pass validation. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) |
| `Set.prototype.delete()` | Removes a required field after it passes validation. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/delete) |

### Day 5

- **Part 1** — Find the highest seat ID.
- **Part 2** — Find the missing seat ID whose two neighbors are occupied.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the boarding passes. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `Array.prototype.forEach()` | Decodes each boarding pass. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) |
| `String.prototype.slice()` | Separates the row and column codes. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice) |
| `Math.floor()` | Rounds each partition midpoint down to an integer. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) |
| `new Set()` | Creates a set of occupied seat IDs. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) |
| `Set.prototype.add()` | Records each decoded seat ID. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) |
| `Set.prototype.has()` | Checks whether a seat ID or its neighbors appear in the input. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has) |

### Day 6

- **Part 1** — Sum the number of questions that anyone answered yes to in each group.
- **Part 2** — Sum the number of questions that everyone answered yes to in each group.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the answer sheet. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `String.prototype.includes()` | Checks whether a person answered yes to a question. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) |
| `Array.prototype.map()` | Produces one count per group. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) |
| `Array.prototype.reduce()` | Adds the group counts together. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) |
| `new Set()` | Creates a collection of unique yes answers. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) |
| `Set.prototype.add()` | Records a question in the group’s answer set. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) |

### Day 7

- **Part 1** — Count the colors that can contain a shiny gold bag, directly or through other bags.
- **Part 2** — Count all individual bags inside one shiny gold bag, including nested bags.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the rules. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `String.prototype.replaceAll()` | Normalizes Windows line endings before splitting the rules. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll) |
| `Array.prototype.map()` | Splits each rule into its outer color and contents. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) |
| `Array.prototype.slice()` | Keeps the words that form an inner bag color. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) |
| `Array.prototype.join()` | Joins those words into one color name. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join) |
| `Array.prototype.push()` | Appends bag relationships and adds colors to the pending stack. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) |
| `Array.prototype.pop()` | Takes the latest pending color from the stack. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) |
| `Number()` | Converts the quantity of an inner bag to a number. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) |
| `new Map()` | Creates lookups for containment and computed totals. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Map) |
| `Map.prototype.has()` | Checks whether a parent list or computed total exists. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has) |
| `Map.prototype.get()` | Reads a color’s relationships or cached total. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get) |
| `Map.prototype.set()` | Stores bag relationships and computed totals. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set) |
| `new Set()` | Tracks outer colors that can contain shiny gold. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) |
| `Set.prototype.has()` | Checks whether an outer color has already been found. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has) |
| `Set.prototype.add()` | Records each newly found outer color. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) |

### Day 8

- **Part 1** — Report the accumulator just before an instruction repeats.
- **Part 2** — Swap one `jmp` or `nop` and report the accumulator when the repaired program terminates.

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the boot code. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `String.prototype.replaceAll()` | Normalizes Windows line endings before splitting the instructions. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll) |
| `Array.prototype.map()` | Parses each line as an operation and argument. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) |
| `Number()` | Converts a signed argument from text to a number. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) |
| `new Set()` | Creates a fresh set of visited indexes for each run. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) |
| `Set.prototype.has()` | Detects when an instruction index would be visited again. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has) |
| `Set.prototype.add()` | Records the index of an instruction before executing it. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) |
