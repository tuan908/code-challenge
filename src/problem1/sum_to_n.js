// Implementation 1: Mathematical Formula (Gauss's Formula)
var sum_to_n_a = n => {
  return (n * (n + 1)) / 2;
};

// Implementation 2: Iterative Approach
var sum_to_n_b = n => {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

// Implementation 3: Recursive Approach
var sum_to_n_c = n => {
  if (n === 1) {
    return 1;
  }
  return n + sum_to_n_c(n - 1);
};

// Test cases
console.log("Testing sum_to_n_a here =====:");
console.log("[Test #1] sum_to_n_a(1) =", sum_to_n_a(1)); // Should be 1
console.log("[Test #2] sum_to_n_b(5) =", sum_to_n_a(5)); // Should be 5
console.log("[Test #3] sum_to_n_a(10) =", sum_to_n_a(10)); // Should be 55

console.log("Testing sum_to_n_b here =====:");
console.log("[Test #1] sum_to_n_b(1) =", sum_to_n_b(1)); // Should be 1
console.log("[Test #2] sum_to_n_b(5) =", sum_to_n_b(5)); // Should be 5
console.log("[Test #3] sum_to_n_b(10) =", sum_to_n_b(10)); // Should be 55

console.log("Testing sum_to_n_c here =====:");
console.log("[Test #1] sum_to_n_c(1) =", sum_to_n_c(1)); // Should be 1
console.log("[Test #2] sum_to_n_c(5) =", sum_to_n_c(5)); // Should be 5
console.log("[Test #3] sum_to_n_c(10) =", sum_to_n_c(10)); // Should be 55