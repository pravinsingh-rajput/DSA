// 27. Remove Element
// https://leetcode.com/problems/remove-element/description/

var removeElement = function (nums, val) {
  let k = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
};

/**
 * Logic
 *
 * we use two pointer k to track all unique elements
 * keep k at 0 we check of i is not equal to val
 * we assign k the value of i and incremnet the k
 *
 * **/
