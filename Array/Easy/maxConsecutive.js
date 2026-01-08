// https://leetcode.com/problems/max-consecutive-ones/description/
// Given a binary array nums, return the maximum number of consecutive 1's in the array.

// Example 1:
// Input: nums = [1,1,0,1,1,1]
// Output: 3

let nums = [0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1];

function maxConsecutive(nums) {
  let max = 0;
  let current = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      current++;
      max = max > current ? max : current;
    } else {
      current = 0;
    }
  }
  return max;
}

console.log(maxConsecutive(nums));
