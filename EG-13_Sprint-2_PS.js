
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

// console.log(isPalindrome("racecar"))




// Problem 4: Sum Array Elements

function sumArray(nums) {
    let sum = 0;

    for (let num of nums) {
        sum += num;
    }

    return sum;
}
// console.log(sumArray([10,20,30,40]));





// Problem 5: Count Vowels

function countVowels(str) {
    let count = 0;
    const vowels = "aeiou";

    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}
// console.log(countVowels("Javascript"))




// Problem 6: Two Sum

function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}
// console.log(twoSum([2,7,11,15],9))




// Problem 7: Flatten a Nested Array

function flattenArray(arr) {
    const result = [];

    for (let item of arr) {
        if (Array.isArray(item)) {
            result.push(...flattenArray(item));
        } else {
            result.push(item);
        }
    }

    return result;
}
// console.log(flattenArray([1, [2, [3, 4], 5]]));




// Problem 8: Group Anagrams
function groupAnagrams(strs) {
    const groups = new Map();

    for (let str of strs) {
        const key = str.split("").sort().join("");

        if (!groups.has(key)) {
            groups.set(key, []);
        }

        groups.get(key).push(str);
    }

    return Array.from(groups.values());
}
// console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))






// Problem 9: Longest Substring Without Repeating Characters

function lengthOfLongestSubstring(s) {
    const seen = new Map();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        const char = s[right];

        if (seen.has(char) && seen.get(char) >= left) {
            left = seen.get(char) + 1;
        }

        seen.set(char, right);

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}
// console.log(lengthOfLongestSubstring("abcabcbb"));



// Problem 10: Deep Clone an Object

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item));
    }

    const clonedObj = {};

    for (let key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            clonedObj[key] = deepClone(obj[key]);
        }
    }

    return clonedObj;
}
// console.log(deepClone( { a: 1, b: { c: 2 } }));