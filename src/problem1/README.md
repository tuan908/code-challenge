# Task

### Provide 3 unique implementations of the following function in JavaScript

Input `n` - any integer

<em>Assuming this input will always produce a result lesser than `Number.MAX_SAFE_INTEGER`.</em>

Output `return` - summation of `n`, i.e. `sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15`

```javascript
var sum_to_n_a = function(n) {
    // Your code here
}

var sum_to_n_b = function(n) {
    // Your code here
}

var sum_to_n_c = function(n) {
    // Your code here
}
```

### Solution:

#### Implementation 1: Mathematical Formula (Gauss's Formula)
```javascript
export var sum_to_n_a = (n: number): number => {
	// Your code here
	return (n * (n + 1)) / 2;
};
```

#### Implementation 2: Iterative Approach With For Loop

```javascript
export var sum_to_n_b = (n: number): number => {
	// Your code here
	let sum = 0;
	for (let i = 1; i <= n; i++) {
		sum += i;
	}
	return sum;
};
```

#### Implementation 3: Recursive Approach

```javascript
export var sum_to_n_c = (n: number): number => {
	// Your code here
	if (n === 1) {
		return 1;
	}
	return n + sum_to_n_c(n - 1);
};
```
