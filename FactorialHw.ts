export {}

// Returns n! (factorial) using a loop
function factorial(n: number): number {
    // Requirement 2: reject negative numbers
    if (n < 0) {
        throw new Error(`Factorial is not defined for negative numbers: ${n}`)
    }

    // Start at 1 and multiply by each integer from 2 up to n
    let result = 1
    for (let i = 2; i <= n; i++) {
        result *= i
    }

    return result
}

// Valid inputs
console.log(factorial(0))  // 1 (by definition)
console.log(factorial(1))  // 1
console.log(factorial(5))  // 120
console.log(factorial(10)) // 3628800

// Invalid input should throw error
try {
    console.log(factorial(-3))
} catch (error) {
    console.log((error as Error).message)
}

/* Output:
1
1
120
3628800
Factorial is not defined for negative numbers: -3 */