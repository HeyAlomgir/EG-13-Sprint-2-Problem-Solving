
// Problem 1: Reverse a String

function reverseString(str) {
    return str.split("").reverse().join("");
}
// console.log(reverseString("Alomgir"));




// Problem 2: Find Maximum

function findMax(nums) {
    let max = nums[0];

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > max) {
            max = nums[i];
        }
    }

    return max;
}
// console.log(findMax([3,7,2,9,5]));





// Problem 3: Check for Palindrome


function isPalindrome(str) {
    return str === str.split("").reverse().join("");
}

console.log(isPalindrome("racecar"))


