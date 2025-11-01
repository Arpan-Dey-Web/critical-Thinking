/*
 * 0(n) => if element increase time complexity increase with element not so good or bad
 * 0(n)2 => for 1 element it go double this is not so good but we can customize it, and keep it good
 * 0(1) => very good element increased or decreased does'nt metter it always fixed that time
 * 0(log n) => it also good initially it take time but whenever increase element it's time taking become less by half
 * 0(n!) => Very bad for coading we should excape it from this
 */

//  🧮 1️⃣ Constant Time – O(1)
// 👉 Runs same time no matter how big the input is.

function getFirstElement(arr) {
  return arr[0];
}

// Big O: O(1)
// Why: Only one operation — doesn’t depend on array length.

// 🔁 2️⃣ Linear Time – O(n)

// 👉 Grows directly with input size.

function printAll(arr) {
  for (let item of arr) {
    console.log(item);
  }
}

// Big O: O(n)
// Why: Runs loop once for each element.

// 🧩 3️⃣ Quadratic Time – O(n²)

// 👉 Grows much faster (used in nested loops).

function printPairs(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      console.log(arr[i], arr[j]);
    }
  }
}

// Big O: O(n²)
// Why: Inner loop × outer loop = n × n.

// 🕵️‍♂️ 4️⃣ Logarithmic Time – O(log n)

// 👉 Input gets reduced each step (like binary search).

function binarySearch(arr, target) {
  let left = 0,
    right = arr.length - 1;

  for (; left <= right; ) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // পাওয়া গেলে index রিটার্ন করো
    } else if (arr[mid] < target) {
      left = mid + 1; // ডান দিকের অর্ধেক রাখো
    } else {
      right = mid - 1; // বাম দিকের অর্ধেক রাখো
    }
  }

  return -1; // না পেলে -1
}

// Big O: O(log n)
// Why: Each step halves the array.

// 🧠 5️⃣ Cubic Time – O(n³)

// 👉 Triple nested loop — grows even faster.

function printTriplets(arr) {
  for (let i of arr) for (let j of arr) for (let k of arr) console.log(i, j, k);
}

// Big O: O(n³)

// ⚙️ 6️⃣ Exponential Time – O(2ⁿ)

// 👉 Often seen in recursion problems like Fibonacci.

function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

// Big O: O(2ⁿ)
// Why: Each call spawns 2 more calls.



