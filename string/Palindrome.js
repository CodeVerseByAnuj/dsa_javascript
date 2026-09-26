let s = "abca";
let i = 0;
let j = s.length - 1;

function isPailendrone(s) {
    while (i < j) {
        char1 = s.charAt(s);
        char2 = s.charAt(j);
        if (char1 === char2) {
            i++;
            j--;
        } else {
            return false;
        }
    }
    return true
}

console.log(isPailendrone(s),"09")