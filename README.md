# Project 7 - Advent of code

## Instructions
Complete the first 10 days of the 2020 Advent of CodeLinks to an external site. challenges using Node.js

Include thorough inline comments explaining your logic, implementation approach, and understanding of each problem.

See [Built-in methods and functions](#built-in-methods-and-functions) for official Node.js and MDN documentation.

Submission Deliverables:

Submit the URL to your public GitHub repository containing all solution files (e.g., organized by day in a clean README.md).

## Built-in methods and functions

### Universal (Days 1–5)

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `require()` | Loads the file system module. | [Node.js](https://nodejs.org/api/modules.html#requireid) |
| `fs.readFileSync()` | Reads the puzzle input as UTF-8 text. | [Node.js](https://nodejs.org/api/fs.html#fsreadfilesyncpath-options) |
| `console.log()` | Prints puzzle results. | [Node.js](https://nodejs.org/api/console.html#consolelogdata-args) |
| `String.prototype.split()` | Divides the input into lines, records, or fields. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) |

### Day 1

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

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the password records. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `Array.prototype.map()` | Splits each password record into its components. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) |
| `Number()` | Converts policy limits and positions to numbers. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) |
| `String.prototype.slice()` | Removes the colon after the policy letter. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice) |

### Day 3

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `Array.prototype.slice()` | Skips the first row of the terrain map. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) |

### Day 4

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

| API | Use in the solution | Documentation |
| --- | --- | --- |
| `String.prototype.trim()` | Removes whitespace around the boarding passes. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim) |
| `Array.prototype.forEach()` | Decodes each boarding pass. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) |
| `String.prototype.slice()` | Separates the row and column codes. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice) |
| `Math.floor()` | Rounds each partition midpoint down to an integer. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) |
| `new Set()` | Creates a set of occupied seat IDs. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) |
| `Set.prototype.add()` | Records each decoded seat ID. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) |
| `Set.prototype.has()` | Checks whether a seat ID or its neighbors appear in the input. | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has) |
