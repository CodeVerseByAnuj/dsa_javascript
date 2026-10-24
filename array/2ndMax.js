let arr = [7, 7, 4, 5, 5, 2];

let firstMax = -Infinity;
let secondMax = -Infinity;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > firstMax) {
        secondMax = firstMax;
        firstMax = arr[i];
    } else if (arr[i] < firstMax && arr[i] > secondMax) {
        secondMax = arr[i];
    }
}

console.log(secondMax); // 5