let s = "anagram";
let t = "nagaram";

function anagram(s, t) {
    let str1 = s.split("").sort().join("");
    let str2 = t.split("").sort().join("");
    console.log(str1, str2)
    if (str1 === str2) {
        return true;
    }
    return false;
}

console.log(anagram(s, t), "44")