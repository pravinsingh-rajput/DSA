/**
 * 26. Remove Duplicates from Sorted Array
 * https://leetcode.com/problems/remove-duplicates-from-sorted-array/
 */

// Example Input
// const arr = [4, 4, 5];
const arr = [1, 2, 2, 2, 3, 4, 4, 5, 8, 11, 12, 12, 14, 15];

const removeDuplicate = (arr) => {
  if (arr.length <= 1) return arr;

  let x = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[x]) {
      x++;
      arr[x] = arr[i];
    }
  }

  return arr.slice(0, x + 1);
};

console.log(removeDuplicate(arr));

/**
 * Logic
 * We take two pointer in this k to track all the unique elements count and we keep incrementing it
 * if the k is not equal to i and then after increment we swap assign k with the value of i
 **/

/**
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
