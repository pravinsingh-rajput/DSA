// 344. Reverse Array String
// https://leetcode.com/problems/reverse-string/description/

function reverseString(s) {
  let first = 0;
  let last = s.length - 1;

  while (first < last) {
    [s[first], s[last]] = [s[last], s[first]];
    first++;
    last--;
  }
  return s;
}

/**
 *
 * Swapping first index with last index - i
 *
 * Time Complexity 0(n)
 * Space Complexity 0(1)
 *
 * **/

// For loop
// var reverseString = function (s) {
//   let last = s.length - 1;

//   for (let i = 0; i < Math.floor(s.length / 2); i++) {
//     [s[i], s[last - i]] = [s[last - i], s[i]];
//   }
// };

// while loop
