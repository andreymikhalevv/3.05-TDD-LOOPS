/**
 * @param {string} word - The word to repeat.
 * @param {number} n - The number of times to repeat the word.
 * @returns {string} The word repeated n times.
 *
 * @example
 * echo("bird", 3); // "birdbirdbird"
 * @example
 * echo("a", 5); // "aaaaa"
 * @example
 * echo("test", 1); // "test"
 */
export function echo(word, n) {
  // TODO
  let result = "";
  for (let i = 0; i < n; i++) {
    result += word;
  }
  return result;
}

/**
 * @param {string} word - The word to repeat.
 * @param {number} n - The number of times to repeat the word.
 * @returns {string} The word repeated n times, separated by spaces.
 *
 * @example
 * echoWithSpace("badger", 3); // "badger badger badger"
 * @example
 * echoWithSpace("a", 2); // "a a"
 * @example
 * echoWithSpace("test", 1); // "test"
 */
export function echoWithSpace(word, n) {
  if (word === "" || n <= 0) return "";
  {
    let result = "";
    for (let i = 0; i < n; i++) {
      result += word;
      // Add a space if it's not the last iteration
      //
      //i __________i < 2_____________Add space?
      //0___________true______________yes
      //1___________true______________yes
      //2___________false_____________NO

      if (i < n - 1) {
        result += " ";
      }
    }
    return result;
    // TODO
  }
}

/**
 * @param {number} n - The number to stop at
 * @returns {number} The sum of all integers from 1 to n, inclusive.
 *
 * @example
 * sumTo(5); // 15
 * @example
 * sumTo(1); // 1
 * @example
 * sumTo(100); // 5050
 */
export function sumTo(n) {
  //sumTO(n) = 1 + 2 + 3 + ... + n
  //sumTo(5) = 1 + 2 + 3 + 4 + 5 = 15
  if (n <= 0) return 0;
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
  // TODO
}

/**
 * @param {number} a - The starting integer.
 * @param {number} z - The ending integer.
 * @returns {number} The sum of all integers from a to z, inclusive.
 *
 * @example
 * sumFromTo(1, 3); // 6
 * @example
 * sumFromTo(5, 7); // 18
 * @example
 * sumFromTo(2, 2); // 2
 * @example
 * sumFromTo(-2,7); is -2 + -1 + 0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 = 25
 * ___________________(a < 0)______________________________(z = 7)
 * sumFromTo(-2, 3); // 3
 */
export function sumFromTo(a, z) {
  if (a > z) return 0;
  let sum = 0;
  for (let i = a; i <= z; i++) {
    sum += i;
  }
  return sum;
  // TODO
}

/**
 * Counts down from n to 1, inclusive, by logging each number to the console.
 * @param {number} n - The number to start counting down from.
 *
 * @example
 * countdown(3); // logs 3, 2, 1
 * @example
 * countdown(1); // logs 1
 * @example
 * countdown(5); // logs 5, 4, 3, 2, 1
 */
export function countdown(n) {
  if (n <= 0) return;
  for (let i = n; i >= 1; i--) {
    console.log(i);
  }
  // TODO
  //i-- _______----->  _________i = i - 1
}

/**
 * @param {number} n - The ending number.
 * @returns {number} The sum of all odd numbers from 1 to n, inclusive.
 *
 * @example
 * sumOddsToN(5); // 9.    1 + 3 + 5 = 9
 * @example
 * sumOddsToN(10); // 25.    1 + 3 + 5 + 7 + 9 = 25
 * @example
 * sumOddsToN(1); // 1.     Only 1 is odd between 1 and 1
 */
export function sumOddsToN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i += 2) {
    sum += i;
  }
  return sum;
  // TODO
}

/**
 * A petri dish starts with a certain number of bacteria cells.
 * That number doubles every 20 minutes.
 *
 * @param {number} start - The starting number of bacteria cells.
 * @param {number} target - The target number of bacteria cells.
 * @returns {number} The number of minutes required to reach the target size.
 * @returns {undefined} Undefined if the starting number is <= 0
 *
 * @example
 * getGrowthTime(1, 8); // 60.    1 -> 2 (20 min) -> 4 (40 min) -> 8 (60 min)
 * @example
 * getGrowthTime(2, 78); // 120.  2 -> 4 (20 min) -> 8 (40 min) -> 16 (60 min) -> 32 (80 min) -> 64 (100 min) -> 128 (120 min)
 * @example
 * getGrowthTime(5, 78); // 80.   5 -> 10 (20 min) -> 20 (40 min) -> 40 (60 min) -> 80 (80 min)
 */
export function getGrowthTime(start, target) {
  if (start <= 0) return undefined;
  if (start >= target) return 0;

  let time = 0;
  let current = start;

  while (current < target) {
    current *= 2;
    time += 20;
  }

  return time;
  // TODO
}

/**
 * The amount of money in a savings account grows by a certain rate every year.
 *
 * @param {number} start - The starting amount.
 * @param {number} rate - The growth rate per year (as a decimal, e.g. .05 = 5%)
 * @param {number} target - The target amount.
 * @returns {number} The number of years required to reach the target amount.
 * @returns {undefined} Undefined if start or rate <= 0
 *
 * @example
 * getCompoundTime(100, 0.1, 200); // 8.   100 -> 110 -> 121 -> 133.1 -> 146.41 -> 161.051 -> 177.1561 -> 194.87171 -> 214.358881
 * @example
 * getCompoundTime(2000, 0.05, 5000); // 19
 * @example
 * getCompoundTime(30000, 0.04, 50000); // 14
 */
export function getCompoundTime(start, rate, target) {
  if (start <= 0 || rate <= 0) return undefined;
  if (start >= target) return 0;

  let years = 0;
  let current = start;

  while (current < target) {
    current += current * rate;
    years += 1;
  }

  return years;
  // TODO
}

/**
 * An empty bucket sits some distance away from a water faucet.
 * You need to fill the bucket with water, but your only container
 * is a leaky colander. Each time you fill the colander and run to the bucket,
 * the colander loses more and more water due to the leakage.
 *
 * Each trip,
 *
 *
 *  the colander
 *
 *
 * can carry one less cup of water than the previous trip.
 * The colander can always carry at least one cup of
 *
 *
 *  water per trip.
 *
 * @param {number} colander - The initial cups of water the colander can carry.
 * @param {number} bucket - The cups of water needed to fill the bucket.
 * @returns {number} - The number of trips required to fill the bucket.
 *
 * @example
 * moveWater(5, 18); // 8
 * // 5 + 4 + 3 + 2 + 1 + 1 + 1 + 1 >= 18 | 8 trips
 * @example
 * moveWater(5, 11); // 3
 * // 5 + 4 + 3 >= 11 | 3 trips.   5 + 4 + 2 = 11 | 3 trips
 * @example
 * moveWater(7, 3); // 1
 */
export function moveWater(colander, bucket) {
  if (colander <= 0) return undefined;
  if (bucket <= 0) return 0;
  if (colander >= bucket) return 1;

  let trips = 0; // Number of trips made
  let currentCapacity = colander; // Current capacity of the colander for this trip
  let totalWater = 0; // Total water collected so far
  while (totalWater < bucket) {
    // Keep making trips until we fill the bucket
    totalWater += currentCapacity; // Add the current trip's water to the total
    trips += 1; // Increment the trip count
    if (currentCapacity > 1) {
      currentCapacity -= 1; // Decrease capacity for next trip, but not below 1
    }
  }
  return trips;
  // TODO
}

/**
 * This is a classic interview question! :)
 * Log numbers from 1 to n to the console.
 *  - Multiples of 3 are replaced with "fizz"
 *  - Multiples of 5 are replaced with "buzz"
 *  - Multiples of both 3 and 5 are replaced with "fizzbuzz"
 *
 * @param {number} n - The ending number.
 *
 * @example
 * fizzbuzz(6); // logs 1, 2, fizz, 4, buzz, fizz.   Go up to 6 here
 * @example
 * fizzbuzz(3); // logs 1, 2, fizz.  Only go up to 3  here
 * @example
 * fizzbuzz(15); // logs 1, 2, fizz, 4, buzz, fizz, 7, 8, fizz, buzz, 11, fizz, 13, 14, fizzbuzz
 */
export function fizzbuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("fizzbuzz");
    } else if (i % 3 === 0) {
      console.log("fizz");
    } else if (i % 5 === 0) {
      console.log("buzz");
    } else {
      console.log(i);
    }
    // TODO
  }
}
