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

const data = input.trim().split('\n\n');

let part1 = () =>{
    let validPassports = 0;

    for(const passport of data){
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
console.log(part1());
