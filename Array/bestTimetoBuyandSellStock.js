// 121. Best Time to Buy and Sell Stock
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/

const prices = [6, 1, 8, 4, 2, 4, 1];

function maxProfit(prices) {
  let smallest = Infinity;
  let maxprofit = 0;

  for (let i = 0; i < prices.length; i++) {
    if (smallest > prices[i]) {
      smallest = prices[i];
    } else if (prices[i] - smallest > maxprofit) {
      maxprofit = prices[i] - smallest;
    }
  }

  return maxprofit;
}

console.log(maxProfit(prices));


/**
 * 
 * Logic
 * 
 * We Start assuming samllest number as infinity or 0 index of price and maxprofit as 0
 * we Check if another number is smaller than infinity or 0 index and if it is
 * We Assign the value of that to smallest
 * 
 * else
 * we check if maxprofit is less than currnet value i - smallest
 * if it is we assign that to maxvalue
 *
 * 
 * **/
