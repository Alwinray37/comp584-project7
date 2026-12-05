// The automatic passport scanners are slow because they're having trouble detecting which passports have all required fields. The expected fields are as follows:

// byr (Birth Year)
// iyr (Issue Year)
// eyr (Expiration Year)
// hgt (Height)
// hcl (Hair Color)
// ecl (Eye Color)
// pid (Passport ID)
// cid (Country ID)

const fs = require('fs');
const input = fs.readFileSync(`input.txt`, 'utf8');

// A blank line marks the end of a passport. A single line break can occur within one.
const data = input.trim().split('\n\n');

// Part 1
// Count passports with all seven required fields. The cid field is optional.
let part1 = () =>{
    let validPassports = 0;

    for(const passport of data){
        // Any missing required field skips this passport. The optional cid field is ignored.
        switch(true){
            case !passport.includes('byr'):
            case !passport.includes('iyr'):
            case !passport.includes('eyr'):
            case !passport.includes('hgt'):
            case !passport.includes('hcl'):
            case !passport.includes('ecl'):
            case !passport.includes('pid'):
                continue;
        }

        validPassports++;
    }

    return validPassports;
}
console.log("Part 1 ans:", part1());

// Part 2
// Count passports where all seven required fields are present and pass their validation rules.

// each other field has strict rules about what values are valid for automatic validation:

// byr (Birth Year) - four digits; at least 1920 and at most 2002.
// iyr (Issue Year) - four digits; at least 2010 and at most 2020.
// eyr (Expiration Year) - four digits; at least 2020 and at most 2030.
// hgt (Height) - a number followed by either cm or in:
// If cm, the number must be at least 150 and at most 193.
// If in, the number must be at least 59 and at most 76.
// hcl (Hair Color) - a # followed by exactly six characters 0-9 or a-f.
// ecl (Eye Color) - exactly one of: amb blu brn gry grn hzl oth.
// pid (Passport ID) - a nine-digit number, including leading zeroes.
// cid (Country ID) - ignored, missing or not.
// Your job is to count the passports where all required fields are both present and valid according to the above rules.

let part2 = () => {
    let validPassports = 0;

    for (const passport of data) {
        // Fields can span several lines. Replace line breaks with spaces before splitting.
        const passElements = passport.replaceAll('\n', ' ').split(' ');
        // Track the required keys separately so an optional field cannot replace a missing one.
        const missingFields = new Set(['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid']);
        let valid = true;

        for (const element of passElements) {
            // The first colon separates the field name from its value.
            const colon = element.indexOf(':');
            if (colon === -1) continue;
            const key = element.slice(0, colon);
            const value = element.slice(colon + 1);

            // Each case checks one field. Its break exits the switch.
            switch (key) {
                case 'byr':
                    valid = isValidByr(value);
                    break;
                case 'iyr':
                    valid = isValidIyr(value);
                    break;
                case 'eyr':
                    valid = isValidEyr(value);
                    break;
                case 'hgt':
                    valid = isValidHgt(value);
                    break;
                case 'hcl':
                    valid = isValidHcl(value);
                    break;
                case 'ecl':
                    valid = isValidEcl(value);
                    break;
                case 'pid':
                    valid = isValidPid(value);
                    break;
                default:
                    // Skip optional or unrecognized fields and move to the next field.
                    continue;
            }

            // This break exits the field loop after a failed validation.
            if (!valid) break;
            // Remove the key only after its value passes the check.
            missingFields.delete(key);
        }

        // Count the passport once, after every required field has passed.
        if (valid && missingFields.size === 0) validPassports++;
    }
    return validPassports;
}
console.log("Part 2 ans:",part2());

// Check the four-character length before comparing each year to its allowed range.
function isValidByr(byr){
    if(byr.length != 4) return false;
    byr = Number(byr);
    if(byr >= 1920 && byr <= 2002) return true;
    else return false;
}
// console.log("byr:", isValidByr('2002'));
// console.log("byr:", isValidByr('2003'));

function isValidIyr(iyr){
    // range 2010 - 2020
    if(iyr.length != 4) return false;
    if(iyr >= 2010 && iyr <= 2020) return true;
    else return false;
}
// console.log("iyr:", isValidIyr('2009'));
// console.log("iyr:", isValidIyr('2019'));

function isValidEyr(eyr){
    if(eyr.length != 4) return false;
    if(eyr >= 2020 && eyr <= 2030) return true;
    else return false;
}
function isValidHgt(hgt){
    // The last two characters are the unit. Convert the preceding text for the range check.
    const unit = hgt.slice(-2);
    const height = Number(hgt.slice(0, -2));

    if(!unit || !height){
        return false;
    }

    if(unit == 'cm') return (height >= 150 && height <= 193);
    if(unit == 'in') return (height >= 59 && height <= 76);
    else return false;
}
// console.log("hgt 70:",isValidHgt("70"));
// console.log("hgt 70cm:",isValidHgt("70cm"));
// console.log("hgt 70in:",isValidHgt("70in"));

function isValidHcl(hcl){
    // Separate the leading marker from the six-character color code.
    let pound = hcl.slice(0,1);
    let code = hcl.slice(1);
    // console.log(code.length, code);

    if(!pound || pound != "#") return false;
    if(code.length !== 6) return false;
    for(let char of code){
        if (char > 'f') return false;
    }
    
    return true;
}
// console.log("#123abc",isValidHcl("x123abc"));
// console.log("#123abz",isValidHcl("#123abz"));
// console.log("123abc",isValidHcl("123abc"));

function isValidEcl(ecl){
    // The field must equal one of the listed three-letter colors.
    const validEclList = ['amb', 'blu', 'brn', 'gry', 'grn' ,'hzl' ,'oth'];

    return validEclList.includes(ecl);
}
// console.log("ecl: brn", isValidEcl('brn'));
// console.log("ecl: was", isValidEcl('was'));

function isValidPid(pid){
    // Check the original string length so leading zeroes count as characters.
    if(pid.length != 9) return false;
    if(!Number(pid)) return false;
    else return true;
}
// console.log("pid:", isValidPid("000000000"));
// console.log("pid:", isValidPid("0123456789"));
