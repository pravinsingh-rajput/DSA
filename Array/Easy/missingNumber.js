// https://leetcode.com/problems/missing-number/

/**
 *
 * Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.
 * Example 1:
 * Input: nums = [3,0,1]
 * Output: 2
 *
 * **/

let nums = [0, 3, 5, 4, 2, 7, 1];

function missingNumber(nums) {
  let total = (nums.length * (nums.length + 1)) / 2;

  let subtotal = 0;

  for (let i = 0; i < nums.length; i++) {
    subtotal = subtotal + nums[i];
  }

  return total - subtotal;
}

console.log(missingNumber(nums));
